# `@krewire/security`

Directory: `security/` · Subpath exports:

- `.` — Re-exports HTTP and validation guards
- `./http` — `safePath` (path traversal guard), `safeUrl` (SSRF guard), and `isPrivateHost` (private/loopback/link-local host check)
  - `safeUrl` parses via the standard `URL` constructor: `hostname` is lowercased without path/port components, while path segments remain in `pathname`.
  - `isPrivateHost` normalizes hostnames to lowercase and strips IPv6 brackets (`[...]`) before matching loopback, private CIDR, `.local`, `.internal`, and metadata ranges.
- `./validation` — `isEmail`, `minLength`, `required`, `validateObject`
