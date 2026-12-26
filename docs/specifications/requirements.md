# Recovery requirements

| ID | Requirement | Acceptance |
|---|---|---|
| R01 | Dashboard runs locally | Clean install and production build |
| R02 | Simulation clearly labeled | Visible mode label; no claim of hardware connection |
| R03 | Topology data validated | Reject malformed payloads and dangling edges |
| R04 | JSON inspection safe | Render hostile markup as text |
| R05 | Local polling configurable | Endpoint and interval documented; errors and stale state visible |
| R06 | Firmware recoverable | Board/core/library versions and role setup documented |
| R07 | Public demo independent of hardware | No automatic private-network polling |
| R08 | Documentation honest | Separate proposed, simulated, compiled and measured results |

Future requirements: node discovery, multi-peer state, sequence numbers, freshness, TTL, deduplication, adaptive forwarding and confidence-aware sensing. These are not current acceptance gates.
