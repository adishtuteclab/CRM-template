# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not** open a public issue.

Instead, report it privately through one of these channels:

1. GitHub **Security Advisories** (preferred): use the "Report a vulnerability" button on the repository Security tab
2. Open a minimal issue asking maintainers for a private contact channel

Please include:

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

We aim to acknowledge reports within **72 hours** and provide a fix or mitigation plan as soon as possible.

## Scope

This module is a **frontend-only** demo. It uses local mock data and does not connect to a backend by default. Security concerns may include:

- XSS via unsanitized user input in forms
- Dependency vulnerabilities
- Unsafe third-party script usage

Thank you for helping keep this project secure for the community.
