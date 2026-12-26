# Security policy

VEYRA is an experimental research project. No production release is supported. Report vulnerabilities privately to the repository maintainer through GitHub private vulnerability reporting if enabled; otherwise request a private contact without posting exploit details. Do not test against devices without permission.

Known draft risks: open SoftAP, unauthenticated update endpoint, unrestricted CORS, insufficient payload validation, unsafe HTML rendering in the original dashboard and unbounded connection waits. Use isolated lab networks only. Never expose firmware HTTP endpoints to the public Internet. Do not use VEYRA for safety-critical decisions. Public demonstration must default to simulation and render untrusted JSON as text.
