(function(){
  const log = require('log@latest').create('http');
  function pickHttp(){
    return sys.http;
  }
  function normalizeHeaders(h){
    if (!h) return {};
    if (typeof h === 'string') { const i = h.indexOf(':'); if (i>0) return { [h.slice(0,i).trim()]: h.slice(i+1).trim() }; return {}; }
    if (Array.isArray(h)) { const out={}; for (var i=0;i<h.length;i++){ var s=h[i]||''; var j=s.indexOf(':'); if(j>0) out[s.slice(0,j).trim()]=s.slice(j+1).trim(); } return out; }
    if (typeof h === 'object') return h; return {};
  }
  function computeBackoff(attempt, baseDelay, maxDelay){
    const raw = Math.min(maxDelay, baseDelay * Math.pow(2, attempt));
    const jitter = 0.75 + Math.random() * 0.5; // 0.75x - 1.25x
    return Math.floor(raw * jitter);
  }
  async function withRetry(fn, { debug, method='GET', retry=true }){
    const m = (method || '').toUpperCase();
    const isIdempotent = (m === 'GET' || m === 'HEAD' || m === 'OPTIONS' || m === 'DELETE');
    if (!retry || !isIdempotent) return fn();
    const maxRetries = Math.max(0, Number(sys.env.get('http.maxRetries', 0) || 0));
    const baseDelay = Math.max(0, Number(sys.env.get('http.baseDelay', 250) || 250));
    const maxDelay = Math.max(baseDelay, Number(sys.env.get('http.maxDelay', 5000) || 5000));
    let attempt = 0;
    while (true) {
      try {
        const res = await fn();
        const status = res && (res.status || res.code || res.statusCode) || 0;
        if (status === 429 || (status >= 500 && status < 600)) {
          if (attempt < maxRetries) {
            const backoff = computeBackoff(attempt, baseDelay, maxDelay);
            if (debug) log.debug('http.retry', attempt+1, 'status=', status, 'delay=', backoff);
            await new Promise(r => setTimeout(r, backoff));
            attempt++;
            continue;
          }
        }
        return res;
      } catch (err) {
        if (attempt < maxRetries) {
          const backoff = computeBackoff(attempt, baseDelay, maxDelay);
          if (debug) log.debug('http.retryError', attempt+1, 'delay=', backoff);
          await new Promise(r => setTimeout(r, backoff));
          attempt++;
          continue;
        }
        throw err;
      }
    }
  }

  function withTimeout(timeoutMs){
    if (!timeoutMs || typeof timeoutMs !== 'number') return { signal: undefined, clear: () => {} };
    if (typeof AbortController !== 'function') return { signal: undefined, clear: () => {} };
    const ctrl = new AbortController();
    const timer = setTimeout(() => { try { ctrl.abort(); } catch {} }, timeoutMs);
    return { signal: ctrl.signal, clear: () => clearTimeout(timer) };
  }

  const defaultTimeoutMs = Number(sys.env.get('http.timeout', 0) || 0) || 15000;
  function resolveTimeout(timeoutMs){
    if (typeof timeoutMs === 'number' && timeoutMs > 0) return timeoutMs;
    const envTimeout = Number(sys.env.get('http.timeout', 0) || 0);
    return envTimeout > 0 ? envTimeout : defaultTimeoutMs;
  }
  function isDebugEnabled(debug){
    if (debug === true) return true;
    const v = sys.env.get('http.debug', false);
    return v === true || v === '1' || v === 'true';
  }
  async function json({ url, method='GET', headers, bodyObj, debug, timeoutMs, retry=true }){
    const http = pickHttp();
    const hdr = normalizeHeaders(headers);
    hdr['Content-Type'] = hdr['Content-Type'] || 'application/json';
    const body = bodyObj != null ? JSON.stringify(bodyObj) : undefined;
    const debugEnabled = isDebugEnabled(debug);
    if (debugEnabled) log.debug('http.json', method, url);
    const { signal, clear } = withTimeout(resolveTimeout(timeoutMs));
    try {
      const res = await withRetry(() => http.fetch({ url, method, headers: hdr, body, signal, debug: debugEnabled }), { debug: debugEnabled, method, retry });
      const raw = (res && (res.text || res.body || res.data)) || '';
      let j; try { j = JSON.parse(raw); } catch { j = undefined; }
      const status = (res && (res.status || res.code || res.statusCode));
      return { json: j, raw, status, ok: !status || status < 400 };
    } finally { clear(); }
  }
  async function text({ url, method='GET', headers, body, debug, timeoutMs, retry=true }){
    const http = pickHttp();
    const hdr = normalizeHeaders(headers);
    const debugEnabled = isDebugEnabled(debug);
    const { signal, clear } = withTimeout(resolveTimeout(timeoutMs));
    try {
      const res = await withRetry(() => http.fetch({ url, method, headers: hdr, body, signal, debug: debugEnabled }), { debug: debugEnabled, method, retry });
      const status = (res && (res.status || res.code || res.statusCode));
      return { text: (res && (res.text || res.body || res.data)) || '', status, ok: !status || status < 400 };
    } finally { clear(); }
  }
  async function stream({ url, method='GET', headers, body, bodyBase64, debug, retry=false }, onChunk){
    const http = pickHttp();
    const hdr = normalizeHeaders(headers);
    const debugEnabled = isDebugEnabled(debug);
    if (debugEnabled) log.debug('http.stream', method, url);
    const payload = { url, method, headers: hdr, debug: debugEnabled };
    if (bodyBase64) payload.bodyBase64 = bodyBase64;
    else if (body != null) payload.body = String(body);
    // stream requests should not retry by default (server side effects / ordering)
    return withRetry(() => http.stream(payload, typeof onChunk === 'function' ? onChunk : undefined), { debug: debugEnabled, method, retry });
  }
  function toForm(fields){
    const esc = encodeURIComponent;
    const obj = fields || {};
    return Object.keys(obj).map(k => esc(k) + '=' + esc(obj[k] == null ? '' : '' + obj[k])).join('&');
  }
  async function form({ url, method='POST', headers, fields, debug, timeoutMs, retry=true }){
    const http = pickHttp();
    const hdr = normalizeHeaders(headers);
    hdr['Content-Type'] = hdr['Content-Type'] || 'application/x-www-form-urlencoded';
    const body = typeof fields === 'string' ? fields : toForm(fields || {});
    const debugEnabled = isDebugEnabled(debug);
    if (debugEnabled) log.debug('http.form', method, url);
    const { signal, clear } = withTimeout(resolveTimeout(timeoutMs));
    try {
      const res = await withRetry(() => http.fetch({ url, method, headers: hdr, body, signal, debug: debugEnabled }), { debug: debugEnabled, method, retry });
      const raw = (res && (res.text || res.body || res.data)) || '';
      let j; try { j = JSON.parse(raw); } catch { j = undefined; }
      const status = (res && (res.status || res.code || res.statusCode));
      return { json: j, raw, status, ok: !status || status < 400 };
    } finally { clear(); }
  }
  const defaultRetry = true;
  module.exports = { json, text, form, stream, defaultTimeoutMs, defaultRetry };
})();
