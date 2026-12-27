<p align="center"><img src="assets/branding/veyra.svg" width="420" alt="VEYRA — Traffic intelligence, shared at the edge"></p>

# VEYRA

**A decentralized edge-based V2V traffic perception and localized traffic mapping research project.**

Traffic intelligence, shared at the edge.

## Overview
VEYRA explores how nearby vehicles can exchange observations without continuous cloud connectivity. Each vehicle is intended to act as an edge node. Shared observations could support a local traffic-state map. The project originated as a 2026 SIH-related concept and presentation, addressing problem statement 87 as recorded in the original project material.

## Current status
This repository is under recovery. The original concept, presentation, draft ESP32 firmware, React dashboard source and example JSON exist. Physical communication, sensing and localization have not been demonstrated. Maintained dashboard, protocol example and firmware source are included. Local production build and eight protocol tests passed; both npm audits reported zero vulnerabilities at the security checkpoint. Browser interaction acceptance, firmware compilation and physical verification remain pending.

![Prototype and target architecture](assets/diagrams/architecture.svg)

| Capability | Status |
|---|---|
| Local Wi-Fi / HTTP exchange | Draft firmware |
| RSSI distance estimation | Draft algorithm |
| Network visualization | Recovered React source; build passed |
| Anchor-free 2D localization | Research concept |
| Multi-hop gossip and traffic sensing | Proposed |

## Master documentation
Read the [master project specification](docs/MASTER_PROJECT.md), [research roadmap](docs/roadmap/ROADMAP.md) and [resumption guide](docs/guides/RESUME_DEVELOPMENT.md).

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
Clone the repository using `git clone https://github.com/Adityaraj-Gupta-JI/VEYRA.git`. For dashboard setup see [dashboard instructions](apps/dashboard/README.md). For lab firmware see [firmware instructions](firmware/esp32/README.md).

## Research boundaries
VEYRA is not a collision avoidance system, an automotive-certified V2X implementation or a replacement for commercial navigation services. Simulation is not physical validation. The current firmware design is master-peer, not a decentralized mesh.

## Interactive project explainer

The [VEYRA interactive explainer](apps/explainer/index.html) provides a standalone overview of the project, its architecture, localization research and development roadmap.

Download or clone the repository and open the HTML file in a browser. No dependencies or local server are required.

The explainer uses synthetic visualizations and analytical models. It does not represent validated physical experiments.

## Contribution and attribution
See [CONTRIBUTING.md](CONTRIBUTING.md), [CITATION.md](CITATION.md) and [SECURITY.md](SECURITY.md). Original team attribution and licensing remain pending confirmation. Public visibility does not itself grant a reuse license.
