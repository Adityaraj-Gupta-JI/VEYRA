<p align="center"><img src="assets/branding/veyra.svg" width="420" alt="VEYRA — Traffic intelligence, shared at the edge"></p>

# VEYRA

**A decentralized edge-based V2V traffic perception and localized traffic mapping research project.**

Traffic intelligence, shared at the edge.

## Overview
VEYRA explores how nearby vehicles can exchange observations without continuous cloud connectivity. Each vehicle is intended to act as an edge node. Shared observations could support a local traffic-state map. The project originated as a 2026 SIH-related concept and presentation, addressing problem statement 87 as recorded in the original project material.

## Current status
This repository is under recovery. The original concept, presentation, draft ESP32 firmware, React dashboard source and example JSON exist. Physical communication, sensing and localization have not been demonstrated. The recovered source is not yet installed in this repository. No live demo or build result is claimed.

![Prototype and target architecture](assets/diagrams/architecture.svg)

| Capability | Status |
|---|---|
| Local Wi-Fi / HTTP exchange | Draft firmware |
| RSSI distance estimation | Draft algorithm |
| Network visualization | Existing JSX, recovery pending |
| Anchor-free 2D localization | Research concept |
| Multi-hop gossip and traffic sensing | Proposed |

## Repository guide
| Path | Purpose |
|---|---|
| [apps/dashboard](apps/dashboard/README.md) | Network monitor |
| [apps/explainer](apps/explainer/README.md) | Planned public walkthrough |
| [firmware/esp32](firmware/esp32/README.md) | Embedded communication |
| [protocol](protocol/README.md) | Topology contract |
| [docs](docs/README.md) | Architecture, requirements and research |
| [archive](archive/README.md) | Historical material policy |
| [tests](tests/README.md) | Verification plan |
| [.brain](.brain/PROJECT_STATE.md) | Recovery state and decisions |

## Getting started
Clone the repository using `git clone https://github.com/Adityaraj-Gupta-JI/VEYRA.git`. At this checkpoint, read the documentation first. Executable setup commands will be added when the dashboard and firmware are recovered and verified.

## Research boundaries
VEYRA is not a collision avoidance system, an automotive-certified V2X implementation or a replacement for commercial navigation services. Simulation is not physical validation. The current firmware design is master-peer, not a decentralized mesh.

## Contribution and attribution
See [CONTRIBUTING.md](CONTRIBUTING.md), [CITATION.md](CITATION.md) and [SECURITY.md](SECURITY.md). Original team attribution and licensing remain pending confirmation. Public visibility does not itself grant a reuse license.
