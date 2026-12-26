# System architecture

## Recovered design (unverified)
```mermaid
flowchart LR
 B[ESP32 station] -->|POST /update| A[ESP32 SoftAP and HTTP server]
 A -->|GET /data| C[Local React dashboard]
```
The peer sends RSSI and simulated battery data every two seconds. The master retains one peer, expires it after 15 seconds, estimates distance and places it on the positive x-axis. This is an assumed axis, not a measured bearing.

## Target research architecture
```mermaid
flowchart TD
 S[LiDAR / GNSS / IMU] --> P[Edge perception]
 P --> N[Peer communication and forwarding]
 N --> L[Localization and topology]
 L --> F[Confidence-aware traffic fusion]
 F --> V[Local map]
```
Target layers are proposals. Keep sensing, transport, localization, protocol and visualization independently testable. A laptop may perform early perception workloads; ESP32 handles communication.
