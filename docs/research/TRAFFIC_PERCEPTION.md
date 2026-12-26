# Cooperative traffic perception

Future nodes may publish local observations of nearby objects or road occupancy. The present prototype contains no real object detection, LiDAR fusion or traffic-state estimator.

Proposed pipeline: sensor calibration → timestamped detections → frame alignment → association → uncertainty-aware fusion → expiring local map. Separate observations from tracks and aggregate traffic estimates. Avoid double-counting correlated observations; preserve provenance and reject incompatible frames. Candidate outputs include local density, speed distributions and occupancy with confidence and age, not driving commands.

Start with controlled toy-vehicle scenarios and known ground truth. Compare single-node and cooperative estimates using detection precision/recall, position error, duplicate-track rate, coverage and latency. Test occlusion and missing peers. Collect only necessary data and avoid publishing identifiable vehicle or person information. No safety or road-readiness claim is made.
