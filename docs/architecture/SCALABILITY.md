# Scalability and resource model

The current master supports one peer. Scaling requires a different topology and state model, not just increasing the dashboard node limit.

For N nodes, a complete undirected graph has N(N−1)/2 edges; a sparse graph with mean degree k has approximately Nk/2. At N=100 these are 4,950 and 400 edges respectively for k=8. Sparse connectivity alone does not guarantee geometric rigidity.

If each node emits f messages/s of B bytes, aggregate originated payload is NfB bytes/s. Example: 100 nodes × 2 Hz × 200 bytes = 40 kB/s before headers, contention, retransmission and forwarding. Naive flooding can multiply transmissions by O(N) per message; bounded fanout, TTL, duplicate suppression and adaptive rate limits are candidate controls. These are analytical examples, not measured radio throughput.

## Proposed controls
- Keep a bounded neighbor table and expire stale entries using receiver-local monotonic time.
- Use origin ID, boot/session ID and sequence number to deduplicate observations.
- Prioritize fresh local observations; limit queues and discard obsolete updates under load.
- Partition graphs into local neighborhoods; avoid global all-pairs ranging by default.
- Measure CPU time, peak heap, airtime, delivery ratio and age of information as N grows.

The current runtime validator caps nodes at 128 and edges at 1024; these are input limits, not supported network capacity. Evaluate 2, 3, 6 and 10 physical nodes before larger simulated sweeps. Establish bottlenecks before choosing a transport or embedded board.
