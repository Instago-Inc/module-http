# @instago/http

HTTP convenience wrappers over the runtime’s `sys.http.fetch` with retry/backoff.

- Version: 1.0.0
- Entry: index.js
- Exports: `{ json, text, form }`
- Dependencies: native `sys.http.fetch`; uses `env.http.maxRetries`/`env.http.baseDelay` for retry tuning

## API
- `json({ url, method='GET', headers?, bodyObj?, debug? })` → `{ json, raw, status }`
- `text({ url, method='GET', headers?, body?, debug? })` → `{ text, status }`
- `form({ url, method='POST', headers?, fields?, debug? })` → `{ json, raw, status }` with URL-encoded body

## Retry behavior
- Retries on HTTP 429 and 5xx up to `env.http.maxRetries` times with exponential backoff starting at `env.http.baseDelay` ms.

## Example
```js
const http = require('http@1.0.0');

const res = await http.json({
  url: 'https://api.example.com/data',
  method: 'POST',
  bodyObj: { a: 1 }
});
```

## Notes
- Normalizes headers from string/array/object; sets sensible defaults for content-type per helper.

---
For more details, visit https://instago.ai.
