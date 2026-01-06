# http module

This module helps your workflow talk to websites and online services. It makes simple web requests and returns results you can use right away.

Use it when you need to fetch data, send updates, or submit a form to another service. It keeps your steps short and easy to read.

## Quick start
1. Add the module to your step with `require('http@latest')`.
2. Call a helper like `json`, `text`, or `form` with a URL.
3. Check `ok` and use the returned data.

## What it needs
- A `url` for the service you want to call.
- The request type you want (for example, GET or POST).
- Any headers the service expects.
- If the service needs a key or token, include it in headers (for example, `Authorization`).
- Optional settings in `env.json` to control retries and timeouts.

## Examples
```js
const http = require('http@latest');

const res = await http.json({
  url: 'https://api.example.com/status'
});

if (res.ok) {
  console.log('status', res.json);
}
```

```js
const http = require('http@latest');

const res = await http.text({
  url: 'https://example.com/health'
});

if (!res.ok) console.error('request failed', res.status);
```

```js
const http = require('http@latest');

const res = await http.form({
  url: 'https://api.example.com/search',
  fields: { q: 'hello' }
});

if (res.ok) console.log(res.json);
```

For deeper technical details, see `modules_cache/@instago/http/latest/ReadMe.MD`.
