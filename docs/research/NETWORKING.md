# Networking research

The recovered implementation is SoftAP/HTTP master-peer, not mesh. ESP-NOW, BLE and Wi-Fi mesh are candidates for future experiments; payload sizes and peer limits depend on hardware and SDK versions.

Proposed dissemination: discover neighbors, exchange bounded observations, reject duplicate origin/session/sequence tuples, expire stale state and forward only within hop and age limits. Use randomized scheduling and bounded fanout to reduce synchronization and flooding. Adaptive rates may depend on motion, novelty and congestion; compare against fixed-rate baselines.

Threat model: untrusted peers, replay, spoofed measurements, resource exhaustion and loss of connectivity. The draft shared token is not end-to-end authenticated messaging; GET data is not token protected. Future work needs identity, integrity, replay protection, bounded parsing and key lifecycle. Do not expose the lab server publicly.

Measure delivery ratio, latency, age of information, duplicate rate, bytes per useful observation and recovery after node removal. Compare identical workloads and record radio configuration.
