# VEYRA — Master project specification

Revision 1 | 26 December 2026 | Research demonstrator

## Mission and origin
VEYRA explores decentralized vehicle-to-vehicle (V2V) exchange of local observations and reconstruction of traffic state without continuous cloud connectivity. It originated in the SIH 2026 internal selection concept, PS87, EV track. The original outcome was a concept and presentation, not a validated hardware system.

## Current baseline
The recovered React dashboard consumes a versioned topology graph and defaults to a four-node synthetic fixture. The ESP32 draft uses a password-protected SoftAP master and a station peer that posts RSSI every two seconds. The master serves a graph over HTTP; a stale peer expires after 15 seconds. The peer coordinate is assumed along the X axis, not localized. No physical traffic sensing or distributed routing is implemented.

At commit `77090927b33ac7082e79f23b07b16c37211b3358`, supplied terminal evidence records Node 26.15.1, npm 11.16.0, Vite 6.4.6, PostCSS 8.5.35, eight passing protocol tests, a 2.91 s production build and zero findings in both npm audits. Firmware compilation, browser interaction acceptance and physical tests remain unverified. System TRL is provisionally 2.

## Requirements and boundaries
- Preserve explicit simulation provenance and reject malformed topology input.
- Operate the public software demonstrator without hardware or cloud services.
- Keep hardware credentials local; use the firmware only on an isolated lab network.
- Future nodes should exchange timestamped observations with uncertainty, bounded resource use and expiry.
- Do not use the demonstrator for collision avoidance, vehicle control or safety-critical decisions.

## Research architecture
Sense → communicate → aggregate → localize → fuse → visualize. The present implementation covers synthetic visualization and a draft communication path only. Future modules should separate radio adapters, measurement calibration, graph estimation, dissemination and traffic fusion. Define interfaces before selecting new hardware.

## Work packages
| Package | Reference |
|---|---|
| Existing architecture | [System](architecture/system.md) |
| Requirements | [Requirements](specifications/requirements.md) |
| Hardware | [BOM](hardware/bom.md) |
| Data interfaces | [Data flow](architecture/DATA_FLOW.md) |
| Scale | [Scalability](architecture/SCALABILITY.md) |
| Research | [Research index](research/README.md) |
| Future phases | [Roadmap](roadmap/ROADMAP.md) |
| Resumption | [Guide](guides/RESUME_DEVELOPMENT.md) |

## Governance
Manual Git commits and pushes; retain reproducible evidence and distinguish proposals from implemented features. Team attribution and reuse license require confirmation. Original conversation and binary materials remain local pending publication rights. Deployment, CI and release tags are outside the current recovery scope.
