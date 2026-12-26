# Development roadmap

Phases are proposed gates, not scheduled commitments. The recovery stops after documentation and the offline explainer.

| Phase | Deliverable | Exit evidence | Indicative system TRL |
|---|---|---|---|
| 0 | Recovered software and draft firmware | Build, protocol tests, audit, explainer review | 2 |
| 1 | Two-node lab link | Compile both roles; packet delivery, latency and calibrated RSSI logs | 3 candidate |
| 2 | Relative localization | Three or more nodes; known geometry, error and ambiguity analysis | 3 candidate |
| 3 | Distributed communication | Multi-hop delivery, bounded overhead, failure recovery | 3–4 candidate |
| 4 | Cooperative perception | Controlled moving-node trials, ground truth, fusion metrics | 4 candidate |
| 5 | VEYRA Core | Integrated modular lab platform and repeatable evaluation | 4+ subject to evidence |

TRL increases require demonstrated critical functions, not merely completed code. No road trials are authorized by this roadmap. Start with the existing ESP32 boards and toy vehicles; procure additional sensors only after ranging and networking feasibility gates. Revisit architecture after each experiment. See [experiments](../research/EXPERIMENTS.md).
