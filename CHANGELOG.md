## v1.1.0 - Smarter defaults for HTTP helpers
Helpers now fall back to a 15-second timeout unless overridden and honor the new `http.debug` toggle so request tracing is easier. Keywords: http, timeout, debug, defaults.

### Added
- `http.debug` enables consistent debug logging across `json`, `text`, `form`, and `stream` helpers when set to `true`, `'1'`, or `'true'`.
- Every helper now respects a 15-second fallback timeout when `timeoutMs` is omitted or non-positive.

### Changed
- Switched the logger import to `log@latest` and forward the computed debug flag to `sys.http` calls for better observability.

## v1.0.4 - Documentation polish for HTTP helpers
Overview writing now makes helper behavior, retry patterns, and practical usage even clearer. Keywords: documentation, HTTP, usage, helpers.

### Changed
- Refined the README intro to focus on predictable responses, retries, and API call scenarios.
- Matched `docs/index.html` messaging so the published reference mirrors the README guidance.

## v1.0.3 - Documentation clarifications and examples
Documentation refresh tightens usage guidance and expands reference notes and examples. Keywords: documentation, usage, examples, API reference.

### Changed
- Clarified quick start and requirements in the overview documentation.
- Expanded technical reference notes and added an extra usage example.

## v1.0.2 - Documentation refresh for HTTP helpers
Documentation updates refine the module overview and API reference with clearer usage guidance and examples. Keywords: documentation, API reference, examples, usage.

### Changed
- Expanded README technical reference, configuration notes, and usage examples.
- Refreshed docs HTML with an overview section, quick start steps, and sample calls.

## v1.0.1 - Patch release for metadata update
Minor maintenance release focused on packaging metadata with no functional changes. Keywords: patch, metadata, release.

### Changed
- Updated package version metadata for the v1.0.1 release.

## v1.0.0 - Reliable HTTP utilities with retries and timeouts
Initial release of the http module with resilient request helpers and smart defaults for HTTP calls. Keywords: HTTP, retry, timeout, backoff, JSON, form, stream.

### Added
- JSON, text, form, and stream convenience wrappers over sys.http.fetch.
- Retry with exponential backoff for 429/5xx and optional debug logging.
- Timeout handling and header normalization with sensible content-type defaults.
