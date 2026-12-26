# Topology protocol

The legacy JSON example contains network_id, timestamp_utc, mapping_context, nodes and connection_tree. Nodes include id, role, relative position and status. Edges include source, target, distance_m, rssi_dbm and method. Despite its name, connection_tree can contain cycles. The original example labels FTM while firmware estimates RSSI distance. Firmware uses uptime in timestamp_utc and simulated battery values. S02 must define explicit time basis, measurement provenance, schema version and validation. No normative schema is published yet.
