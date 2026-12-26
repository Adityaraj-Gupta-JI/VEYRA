# Experimental plan

All experiments below are proposed, not completed. Record firmware hash, board/SDK, environment, calibration, seed, raw logs and analysis scripts. Use repeated runs and separate calibration from evaluation.

| ID | Experiment | Measurements |
|---|---|---|
| E01 | Compile master and peer; two-node bench link | Build logs, delivery ratio, RTT, reconnect time |
| E02 | RSSI at 1, 2, 3, 5 m where space permits; LOS and obstruction | Bias, MAE, median and p95 error |
| E03 | Three-node triangle and degenerate geometry | Aligned position RMSE, residuals, failure rate |
| E04 | 3–10 nodes; remove and rejoin peers | Delivery, age, overhead, recovery, heap |
| E05 | Controlled moving toy vehicles | Tracking error, coverage, duplicate rate |
| E06 | Seeded simulation at 10, 50, 100 nodes | Runtime, memory, message count, graph sparsity |

Suggested starting protocol: 30 samples per static condition and at least three independent runs; adjust sample size after pilot variance. Report distributions and uncertainty, not only averages. Define acceptance thresholds before evaluation; no performance thresholds have been validated. Keep raw logs separate from synthetic fixtures. Use isolated bench networks and no public-road trials.
