# Relative localization

Two nodes with range d constrain the second node to a circle; bearing is unknown. Setting A=(0,0), B=(d,0) chooses a coordinate convention, not a measured heading.

For three non-collinear nodes with consistent pairwise ranges, set A=(0,0), B=(dAB,0). Then xC=(dAB²+dAC²−dBC²)/(2dAB), yC=±sqrt(dAC²−xC²). Require dAB>0 and strict triangle inequalities. Reflection remains ambiguous; translation and rotation are arbitrary. A single geographic anchor fixes translation only after a frame convention is chosen, not orientation or reflection.

For noisy graphs, estimate positions by minimizing Σ wᵢⱼ(‖pᵢ−pⱼ‖−dᵢⱼ)², with weights based on calibrated uncertainty. Fix gauge freedoms, use multiple initializations and report residuals. Robust losses can reduce outlier influence. Connectivity is not sufficient for rigidity; the fixture's node D has only one incident edge and cannot be uniquely localized. Investigate rigidity, multilateration and multidimensional scaling before claiming reconstruction.

Evaluate against measured ground truth after rigid alignment, report reflection policy, RMSE, median and 95th percentile position error, failure rate and runtime. Do not silently clamp inconsistent geometry into a valid triangle. The current dashboard draws supplied coordinates; it does not solve this optimization.
