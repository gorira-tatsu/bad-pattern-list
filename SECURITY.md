# Security policy

## Report a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/gorira-tatsu/bad-pattern-list/security/advisories/new). Do not post credentials, private data, or an exploit affecting real users in a public issue.

Include the affected revision, a minimal reproduction, impact, and any suggested mitigation. No response-time guarantee is offered.

Unexpected behavior in a third-party library is not necessarily a vulnerability in this project. Follow the upstream project's security policy for sensitive upstream findings; do not publish them in a comparison report before coordinated disclosure.

## Project status

There are no released packages yet. Fixes currently target main.

The runner processes adversarial inputs in bounded workers. Workers are not an operating-system security sandbox. Run experiments only against software you own or are authorized to test, with resource limits and no production credentials. Test data must never trigger calls, SMS, email, payments, or external service requests without explicit authorization.
