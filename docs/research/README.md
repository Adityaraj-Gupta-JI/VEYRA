# Research notes

Historical discussion: 19 August 2026, ESP32 relative positioning and communication. The discussion progressed from RSSI and FTM to relative coordinates, anchor-free localization, JSON graph representation and SoftAP/HTTP. The complete conversation is retained locally; this is a curated technical summary.

For three non-collinear nodes with consistent pairwise distances, choose A=(0,0), B=(dAB,0), xC=(dAB²+dAC²-dBC²)/(2dAB), yC=±sqrt(dAC²-xC²). Distances alone do not resolve global orientation or reflection. Noisy or incomplete measurements require robust estimation and sufficient graph constraints. A single geographic anchor does not establish orientation.

RSSI path-loss estimate: d=10^((RSSI_1m-RSSI)/(10n)). Calibrate n and reference RSSI; multipath and obstacles affect measurements. FTM, UWB and AoA are future candidates; verify hardware compatibility before selection. RSSI is not a reliable obstacle detector.

Future research: weighted least squares, multidimensional scaling, graph rigidity, uncertainty, mobility and confidence-aware traffic fusion. No performance or novelty claim is validated.
