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
