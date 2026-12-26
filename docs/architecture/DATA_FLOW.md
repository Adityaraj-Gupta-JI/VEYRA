# Data flow

## Recovered path
```mermaid
flowchart LR
  P[ESP32 peer RSSI] -->|POST update| M[SoftAP master]
  M -->|GET data| V[Runtime validator]
  S[Synthetic JSON fixture] --> V
  V --> D[React topology and inspector]
```
The master uses receiver-local expiry and reports uptime, not UTC. Simulation uses illustrative coordinates and UTC fixture timestamps. Hardware coordinates assume an X axis. The dashboard uses local HTTP only for hardware mode.

## Proposed path
```mermaid
flowchart LR
  A[Radio and sensors] --> B[Calibrated observations]
  B --> C[Neighbor exchange and deduplication]
  C --> D[Relative graph estimation]
  D --> E[Confidence-aware traffic fusion]
  E --> F[Local map]
```
Future observations should carry origin, session, sequence, measurement type, units, uncertainty, frame ID and freshness. Keep raw observations separate from derived positions and traffic estimates. Define frame transformations and reject stale or incompatible measurements. No future interface in this diagram is implemented.
