# Security Policy

## Reporting a Vulnerability
Please report security issues privately — do **not** open a public GitHub issue.

- **Email:** `security@chinmaydhok.com`
- **security.txt:** https://chinmaydhok.com/.well-known/security.txt
- **Response target:** Acknowledgement within 72 hours; remediation or status update within 7 business days.

## Security Baseline
- Strict CSP (`img-src 'self' data:`, zero inline scripts or handlers) and `Cross-Origin-Resource-Policy: same-origin`
- Keyless `/api/secbot` backend with Secret Manager, Origin / Fetch-Metadata validation, byte-accurate payload limits, per-IP rate limiting, daily IST budget breaker, and strict action-URL allowlists
- Automated CI via Trivy, Gitleaks, Playwright smoke checks, and CSP/link hygiene gates

## Safe Harbor
Good-faith security research that respects user privacy and avoids destructive testing, data exfiltration, or service disruption is welcome.
