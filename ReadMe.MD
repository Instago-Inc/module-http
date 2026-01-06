# http - V8 module

This module keeps your workflows light by handling the repetitive parts of calling web services. It focuses on clear results and predictable behavior so your steps stay readable.

If you need to integrate with third-party APIs without a lot of boilerplate, this module gives you a small set of helpers that are easy to reason about. Learn more at https://instago.ai.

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
- `stream` takes an optional `onChunk` callback and defaults `retry` to `false`.
- `ok` is `true` when no status is present or when the status is `< 400`.

### Configuration
Set these `env` keys to control retries and timeouts:
- `http.maxRetries` (default `0`)
- `http.baseDelay` (default `250`)
- `http.maxDelay` (default `5000`)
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
