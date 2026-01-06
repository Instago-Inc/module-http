# http module

This module helps you make simple web requests. It lets your workflow talk to websites and online services without extra setup.

Use it when you need to read a status page, fetch data, or send a small update to another service. It keeps your steps short and easy to follow.

## Quick start
1. Add the module with `require('http@latest')`.
2. Choose a helper like `json`, `text`, or `form`.
3. Provide the `url` and any headers the service expects.
4. Check `ok`, then use the result.

## What it needs
- A `url` for the site or service you want to call.
- The request type (like GET or POST) if it is not the default.
- Any headers required by the service.
- Required IDs, API keys, or tokens, usually passed in headers like `Authorization`.
- Optional settings in `env.json` for retry behavior.

## Examples
```js
const http = require('http@latest');

const res = await http.json({
  url: 'https://api.example.com/status'
});

if (res.ok) console.log(res.json);
```

```js
const http = require('http@latest');

const res = await http.text({
  url: 'https://example.com/health'
});

if (!res.ok) console.log('request failed', res.status);
```

```js
const http = require('http@latest');

const res = await http.form({
  url: 'https://api.example.com/search',
  fields: { q: 'hello' }
});

if (res.ok) console.log(res.json);
```

If you want technical details, see `ReadMe.MD`.
