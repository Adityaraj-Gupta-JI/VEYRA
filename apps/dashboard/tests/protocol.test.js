import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateTopology} from '../src/protocol.js';
const fixture = () => JSON.parse(readFileSync(new URL('../../../protocol/examples/json_demo.json', import.meta.url)));
test('original four-node graph',()=>assert.equal(validateTopology(fixture()).nodes.length,4));
for (const [name,change] of [['bad version',d=>d.schema_version='0'],['dangling edge',d=>d.connection_tree[0].target='missing'],['duplicate node',d=>d.nodes.push(d.nodes[0])],['bad RSSI',d=>d.connection_tree[0].metrics.rssi_dbm=20],['bad position',d=>d.nodes[0].position_relative.x='0'],['bad timestamp',d=>d.timestamp_utc=123]]) test(name,()=>{const d=fixture();change(d);assert.throws(()=>validateTopology(d));});
test('hardware origin only',()=>{const d=fixture();d.provenance='hardware';d.timestamp_utc=null;d.uptime_ms=100;d.nodes=d.nodes.slice(0,1);d.nodes[0].status.battery_pct=null;d.connection_tree=[];assert.equal(validateTopology(d),d);});
