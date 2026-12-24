# Security Policy

## Privacy Architecture

**INSIDE YOU** runs entirely in the browser:

- No backend server, user accounts, or database.
- No analytics, tracking scripts, or third-party transmission of assessment answers.
- Progress and optional report snapshots stay in `localStorage` on the user's device.
- Opt-in share links encode only the 8 aggregate dimension scores (`0–100`), never raw question responses.

## Reporting a Vulnerability

If you discover a security issue (for example, XSS in URL-hash parsing, report export, or character rendering, or an unsafe dependency), please **do not** disclose exploit details publicly before a fix is available.

Instead, report it via GitHub Security Advisories on this repository (`https://github.com/kushi2-droid/inside-you/security/advisories/new`) or open a minimal report noting that you need a private contact channel.

## Supported Versions

Only the latest state of the `main` branch (deployed via GitHub Pages) is actively maintained.
