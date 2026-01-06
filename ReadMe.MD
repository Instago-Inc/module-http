# module/http - V8 module

This module keeps workflows readable by wrapping common HTTP patterns in a few small helpers. It is designed to return predictable shapes so steps can make simple decisions without extra boilerplate.

Use it whenever you need to call an external API and want retries, timeouts, and parsing handled consistently. Learn more at https://instago.ai.

## Technical reference

### Exports
- `json({ url, method='GET', headers?, bodyObj?, debug?, timeoutMs?, retry? })` -> `{ json, raw, status, ok }`
- `text({ url, method='GET', headers?, body?, debug?, timeoutMs?, retry? })` -> `{ text, status, ok }`
- `form({ url, method='POST', headers?, fields?, debug?, timeoutMs?, retry? })` -> `{ json, raw, status, ok }`
- `stream({ url, method='GET', headers?, body?, bodyBase64?, debug?, retry? }, onChunk?)`
- `defaultTimeoutMs`, `defaultRetry`

### Usage
- `headers` accepts an object, an array of `Header: value` strings, or a single `Header: value` string.
- `json` and `form` set a default `Content-Type` if none is provided.
- `form` accepts either a pre-encoded string or an object of fields.
- `stream` takes an optional `onChunk` callback and defaults `retry` to `false`.
- `ok` is `true` when no status is present or when the status is `< 400`.
- Retries apply only to idempotent methods (`GET`, `HEAD`, `OPTIONS`, `DELETE`) and only for 429/5xx or transport errors.
- `timeoutMs` uses an abort signal when supported, and defaults to the `http.timeout` env value when set.
- `defaultTimeoutMs` reflects `http.timeout` at load time (undefined when disabled); `defaultRetry` is `true`.

### Configuration
Set these `env` keys to control retries and timeouts:
- `http.baseDelay` (default `250`)
- `http.maxDelay` (default `5000`)
- `http.maxRetries` (default `0`)
- `http.timeout` (default `0`, disabled)

### Examples
```js
const http = require('http@latest');

const res = await http.json({
  url: 'https://api.example.com/data',
  method: 'POST',
  bodyObj: { a: 1 }
});

if (!res.ok) console.error('request failed', res.status);
```

```js
const http = require('http@latest');

const res = await http.text({
  url: 'https://example.com/health'
});

console.log('status', res.status);
```
