export function validateTopology(d) {
  const fail = () => { throw new Error('Invalid VEYRA topology'); };
  const str = v => typeof v === 'string' && v.length > 0 && v.length <= 128;
  const num = v => typeof v === 'number' && Number.isFinite(v);
  if (!d || d.schema_version !== '1.0' || !str(d.network_id) || !['simulation','hardware'].includes(d.provenance) || !Array.isArray(d.nodes) || !Array.isArray(d.connection_tree) || d.nodes.length > 128 || d.connection_tree.length > 1024) fail();
  if (d.mapping_context?.coordinate_system !== 'relative_meters' || d.mapping_context?.absolute_anchor != null) fail();
  if (d.provenance === 'simulation' ? (typeof d.timestamp_utc !== 'string' || !Number.isFinite(Date.parse(d.timestamp_utc)) || d.uptime_ms !== null) : (d.timestamp_utc !== null || !Number.isInteger(d.uptime_ms) || d.uptime_ms < 0)) fail();
  const ids = new Set();
  for (const n of d.nodes) {
    if (!n || !str(n.id) || ids.has(n.id) || !str(n.role) || !num(n.position_relative?.x) || !num(n.position_relative?.y) || typeof n.status?.is_active !== 'boolean' || !(n.status.battery_pct === null || (num(n.status.battery_pct) && n.status.battery_pct >= 0 && n.status.battery_pct <= 100))) fail();
    ids.add(n.id);
  }
  const edges = new Set();
  for (const e of d.connection_tree) {
    if (!e || !str(e.edge_id) || edges.has(e.edge_id) || !ids.has(e.source) || !ids.has(e.target) || e.source === e.target || !num(e.metrics?.distance_m) || e.metrics.distance_m < 0 || !num(e.metrics?.rssi_dbm) || e.metrics.rssi_dbm < -127 || e.metrics.rssi_dbm > 0 || e.metrics.method !== (d.provenance === 'simulation' ? 'simulated' : 'wifi_rssi')) fail();
    edges.add(e.edge_id);
  }
  return d;
}
