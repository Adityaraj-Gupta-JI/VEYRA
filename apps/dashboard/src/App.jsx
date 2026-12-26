import React, { useState, useEffect } from 'react';
import { 
  Wifi, Activity, Settings, Box, Database, RefreshCw, Cpu, 
  Battery, BatteryCharging, Zap, Map as MapIcon, Crosshair, 
  Server, Info, ChevronRight, ChevronDown, Copy, CheckCircle2, AlertCircle
} from 'lucide-react';

import MOCK_PAYLOAD from '../../../protocol/examples/json_demo.json';
import {validateTopology} from './protocol.js';

const JsonViewer = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(jsonString); } catch { return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full max-h-[70vh]">
      <div className="flex justify-between items-center px-4 py-2 bg-gray-50 border-b border-gray-200">
        <span className="text-xs font-mono text-gray-500">latest_payload.json</span>
        <button onClick={handleCopy} className="p-1.5 hover:bg-gray-200 rounded text-gray-500 transition-colors flex items-center gap-1">
          {copied ? <CheckCircle2 size={14} className="text-green-600" /> : <Copy size={14} />}
          <span className="text-xs">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div className="p-4 overflow-auto text-sm font-mono whitespace-pre text-gray-700 flex-1">
        <code>{jsonString}</code>
      </div>
    </div>
  );
};

const MeshTopologyView = ({ data, selectedNode, setSelectedNode, selectedEdge, setSelectedEdge }) => {
  if (!data || !data.nodes?.length) return <div className="p-8 text-center text-gray-500">No topology data available</div>;

  const nodes = data.nodes;
  const edges = data.connection_tree || [];

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  nodes.forEach(n => {
    if (n.position_relative.x < minX) minX = n.position_relative.x;
    if (n.position_relative.x > maxX) maxX = n.position_relative.x;
    if (n.position_relative.y < minY) minY = n.position_relative.y;
    if (n.position_relative.y > maxY) maxY = n.position_relative.y;
  });

  const rangeX = (maxX - minX) || 1;
  const rangeY = (maxY - minY) || 1;
  const SVG_SIZE = 1000;
  const PADDING_FACTOR = 0.7; 
  const scale = Math.min((SVG_SIZE * PADDING_FACTOR) / rangeX, (SVG_SIZE * PADDING_FACTOR) / rangeY);
  const offsetX = (SVG_SIZE - (rangeX * scale)) / 2;
  const offsetY = (SVG_SIZE - (rangeY * scale)) / 2;

  const getPos = (x, y) => ({
    cx: (x - minX) * scale + offsetX,
    cy: SVG_SIZE - ((y - minY) * scale + offsetY) 
  });

  return (
    <div className="relative w-full aspect-square md:aspect-video bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden touch-pan-y">
      <svg viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`} className="w-full h-full">
        {edges.map(edge => {
          const source = nodes.find(n => n.id === edge.source);
          const target = nodes.find(n => n.id === edge.target);
          if (!source || !target) return null;
          
          const sPos = getPos(source.position_relative.x, source.position_relative.y);
          const tPos = getPos(target.position_relative.x, target.position_relative.y);
          const isSelected = selectedEdge?.edge_id === edge.edge_id;
          
          const rssi = edge.metrics.rssi_dbm;
          let strokeColor = '#CBD5E1'; 
          if (rssi > -50) strokeColor = '#0052CC'; 
          else if (rssi > -70) strokeColor = '#60A5FA'; 
          else strokeColor = '#FBBF24'; 

          return (
            <g key={edge.edge_id} onClick={() => {setSelectedEdge(edge); setSelectedNode(null);}} className="cursor-pointer">
              <line x1={sPos.cx} y1={sPos.cy} x2={tPos.cx} y2={tPos.cy} stroke="transparent" strokeWidth="30" />
              <line x1={sPos.cx} y1={sPos.cy} x2={tPos.cx} y2={tPos.cy} stroke={isSelected ? '#FFD6C0' : strokeColor} strokeWidth={isSelected ? "8" : "4"} strokeDasharray={edge.metrics.method.includes('ftm') ? "none" : "10,10"} className="transition-all duration-300"/>
              <rect x={(sPos.cx + tPos.cx)/2 - 30} y={(sPos.cy + tPos.cy)/2 - 15} width="60" height="30" fill="#ffffff" rx="15" stroke={isSelected ? '#FFD6C0' : '#E5E7EB'} strokeWidth="2" />
              <text x={(sPos.cx + tPos.cx)/2} y={(sPos.cy + tPos.cy)/2 + 5} textAnchor="middle" fontSize="16" fontWeight="600" fill="#4A4A4A">
                {edge.metrics.distance_m.toFixed(1)}m
              </text>
            </g>
          );
        })}

        {nodes.map(node => {
          const pos = getPos(node.position_relative.x, node.position_relative.y);
          const isOrigin = node.role === 'origin';
          const isSelected = selectedNode?.id === node.id;
          
          return (
            <g key={node.id} transform={`translate(${pos.cx}, ${pos.cy})`} onClick={() => {setSelectedNode(node); setSelectedEdge(null);}} className="cursor-pointer group">
              {isSelected && <circle r="48" fill="none" stroke="#FFD6C0" strokeWidth="6" className="animate-pulse" />}
              <circle r="36" fill={isOrigin ? '#0052CC' : '#ffffff'} stroke={isOrigin ? '#003E99' : '#0052CC'} strokeWidth="4" className="transition-colors duration-300 shadow-lg" />
              {isOrigin ? <path d="M-12,-12 L12,-12 L12,12 L-12,12 Z" fill="none" stroke="#fff" strokeWidth="3" /> : <circle r="12" fill="#0052CC" />}
              <circle cx="25" cy="-25" r="8" fill={node.status.is_active ? "#10B981" : "#EF4444"} stroke="#fff" strokeWidth="2" />
              <rect x="-60" y="45" width="120" height="34" rx="8" fill="#ffffff" stroke="#E5E7EB" strokeWidth="1" opacity="0.9" />
              <text x="0" y="67" textAnchor="middle" fontSize="16" fontWeight="600" fill="#4A4A4A" className="select-none">
                {node.id.split('_')[1] || node.id.substring(node.id.length - 5)}
              </text>
              <text x="0" y="90" textAnchor="middle" fontSize="14" fontWeight="500" fill="#888" className="select-none">
                {isOrigin ? 'ORIGIN' : 'NODE'}
              </text>
            </g>
          );
        })}
      </svg>
      
      {data.mapping_context?.absolute_anchor && (
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-gray-200 shadow-sm pointer-events-none">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
            <MapIcon size={14} /> ABSOLUTE ANCHOR
          </div>
          <div className="text-sm text-gray-800 font-mono">
            {data.mapping_context.absolute_anchor.mapped_to_lat.toFixed(4)}, {data.mapping_context.absolute_anchor.mapped_to_lng.toFixed(4)}
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); 
  const [dataMode, setDataMode] = useState('mesh'); 
  
  const [config, setConfig] = useState({
    ssid: 'VEYRA_LAB',
    ip: '192.168.4.1',
    port: '80',
    endpoint: '/data',
    interval: 2000,
    useMock: true 
  });

  const [networkData, setNetworkData] = useState(MOCK_PAYLOAD);
  const [status, setStatus] = useState('simulation'); 
  const [lastUpdate, setLastUpdate] = useState(new Date());
  
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);

  useEffect(() => {
    let stopped = false, timer, controller;
    setSelectedNode(null); setSelectedEdge(null);
    setNetworkData(config.useMock ? MOCK_PAYLOAD : null);
    setStatus(config.useMock ? 'simulation' : 'connecting');
    async function poll() {
      if (stopped) return;
      if (config.useMock) {
        setNetworkData({...MOCK_PAYLOAD, timestamp_utc: new Date().toISOString()});
        setStatus('simulation'); setLastUpdate(new Date());
      } else {
        controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 3500);
        try {
          if (location.protocol === 'https:') throw new Error('Use local HTTP dashboard');
          if (!/^192\.168\.4\.1$/.test(config.ip) || config.endpoint !== '/data') throw new Error('Use lab endpoint');
          const res = await fetch(`http://${config.ip}/data`, {signal:controller.signal, cache:'no-store', redirect:'error'});
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = validateTopology(await res.json());
          if (data.provenance !== 'hardware') throw new Error('Expected hardware data');
          if (!stopped) { setNetworkData(data); setStatus('connected'); setLastUpdate(new Date()); setSelectedNode(null); setSelectedEdge(null); }
        } catch { if (!stopped) { setStatus('error'); setNetworkData(null); setSelectedNode(null); setSelectedEdge(null); } }
        finally { clearTimeout(timeout); }
      }
      if (!stopped) timer = setTimeout(poll, config.interval);
    }
    poll();
    return () => { stopped = true; clearTimeout(timer); controller?.abort(); };
  }, [config]);

  const activeNodes = networkData?.nodes?.filter(n => n.status.is_active)?.length || 0;
  const totalNodes = networkData?.nodes?.length || 0;
  const batteries = (networkData?.nodes || []).map(n => n.status.battery_pct).filter(Number.isFinite);
  const avgBattery = batteries.length ? `${Math.round(batteries.reduce((a,b)=>a+b,0)/batteries.length)}%` : 'N/A';

  return (
    <div className="flex flex-col h-screen bg-[#F5F5F5] font-sans text-[#4A4A4A]">
      <header className="bg-white border-b border-[#E5E7EB] px-4 py-3 flex justify-between items-center shadow-sm z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0052CC] rounded-xl flex items-center justify-center shadow-md">
            <Wifi className="text-white" size={22} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-gray-900">VEYRA Network Monitor</h1>
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <span className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-green-500' : status === 'error' ? 'bg-red-500' : 'bg-yellow-500 animate-pulse'}`}></span>
              <span className={status === 'error' ? 'text-red-500' : 'text-gray-500'}>
                {status === 'simulation' ? 'SIMULATION • Synthetic data' : status === 'connected' ? `Hardware • ${config.ip}` : 
                 status === 'connecting' ? 'Syncing...' : 'Connection Lost'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-amber-50 px-4 py-2 text-xs text-amber-900">{config.useMock ? "Simulation: positions, signal and battery are illustrative." : "Lab hardware: RSSI distance estimate; direction assumed; battery unavailable."}</div>
      <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-24">
        {activeTab === 'home' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg"><Cpu size={20} className="text-[#0052CC]" /></div>
                  <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">{networkData?.network_id || 'Unknown'}</span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">{activeNodes}<span className="text-lg text-gray-400 font-medium">/{totalNodes}</span></h3>
                  <p className="text-sm font-medium text-gray-500 mt-1">Active Nodes</p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-orange-50 rounded-lg"><BatteryCharging size={20} className="text-[#FF8A4C]" /></div>
                  <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Avg</span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">{avgBattery}</h3>
                  <p className="text-sm font-medium text-gray-500 mt-1">Network Battery</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-1 rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="font-semibold text-gray-800">Connection Pipeline</h3>
                <span className="text-xs text-gray-500 font-mono">{lastUpdate.toLocaleTimeString()}</span>
              </div>
              <div className="p-5 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#0052CC]/10 flex items-center justify-center"><Wifi size={18} className="text-[#0052CC]" /></div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-800">WiFi Soft AP</p>
                    <p className="text-xs text-gray-500">{config.ssid}</p>
                  </div>
                  {status === 'connected' ? <CheckCircle2 size={18} className="text-green-500" /> : <Info size={18} className="text-gray-500" />}
                </div>
                <div className="w-0.5 h-6 bg-gray-200 ml-5 -my-2"></div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#0052CC]/10 flex items-center justify-center"><Server size={18} className="text-[#0052CC]" /></div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-800">HTTP {config.useMock ? 'Mock' : 'GET'}</p>
                    <p className="text-xs text-gray-500 font-mono">{config.ip}{config.endpoint}</p>
                  </div>
                  {status === 'connected' ? <CheckCircle2 size={18} className="text-green-500" /> : <AlertCircle size={18} className="text-red-500" />}
                </div>
                <div className="w-0.5 h-6 bg-gray-200 ml-5 -my-2"></div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#0052CC]/10 flex items-center justify-center"><Box size={18} className="text-[#0052CC]" /></div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-800">JSON Payload</p>
                    <p className="text-xs text-gray-500">Valid structural parsing</p>
                  </div>
                  {networkData ? <CheckCircle2 size={18} className="text-green-500" /> : <RefreshCw size={18} className="text-gray-400" />}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setActiveTab('mesh')}
              className="w-full py-4 bg-[#0052CC] hover:bg-[#003E99] text-white rounded-xl font-semibold shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
            >
              Open Network Topology <ChevronRight size={18} />
            </button>
          </div>
        )}

        {(activeTab === 'mesh' || activeTab === 'data') && (
          <div className="max-w-6xl mx-auto flex flex-col h-full gap-4">
            <div className="flex bg-gray-200/60 p-1 rounded-lg w-full max-w-xs mx-auto">
              <button onClick={() => setDataMode('mesh')} className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${dataMode === 'mesh' ? 'bg-white text-[#0052CC] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>Network Topology</button>
              <button onClick={() => setDataMode('json')} className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${dataMode === 'json' ? 'bg-white text-[#0052CC] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>Raw JSON</button>
            </div>

            {dataMode === 'mesh' ? (
              <div className="flex flex-col gap-4">
                <MeshTopologyView 
                  data={networkData} 
                  selectedNode={selectedNode} setSelectedNode={setSelectedNode}
                  selectedEdge={selectedEdge} setSelectedEdge={setSelectedEdge}
                />
                
                {selectedEdge && <div className="bg-white p-4 rounded-xl border"><strong>{selectedEdge.source} → {selectedEdge.target}</strong><p>{selectedEdge.metrics.distance_m.toFixed(2)} m · {selectedEdge.metrics.rssi_dbm} dBm · {selectedEdge.metrics.method}</p></div>}
                {selectedNode && (
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-lg flex flex-col gap-3">
                    <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${selectedNode.role === 'origin' ? 'bg-[#0052CC] text-white' : 'bg-blue-50 text-[#0052CC]'}`}>
                          <Box size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 font-mono text-lg">{selectedNode.id}</h4>
                          <span className="text-xs font-semibold tracking-wider uppercase text-gray-500">{selectedNode.role}</span>
                        </div>
                      </div>
                      <button onClick={() => setSelectedNode(null)} className="p-1 text-gray-400 hover:text-gray-800"><ChevronDown size={20}/></button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Battery Level</p>
                        <div className="flex items-center gap-2">
                          <Battery size={16} className={selectedNode.status.battery_pct > 20 ? 'text-green-500' : 'text-red-500'} />
                          <span className="font-semibold text-gray-800">{selectedNode.status.battery_pct === null ? "N/A" : `${selectedNode.status.battery_pct}%`}</span>
                        </div>
                      </div>
                      <div className="col-span-2 bg-gray-50 p-3 rounded-lg border border-gray-100 flex justify-between items-center">
                         <div>
                           <p className="text-xs text-gray-500 mb-0.5">Relative Coordinates (m)</p>
                           <p className="font-mono text-sm font-semibold text-gray-800">X: {selectedNode.position_relative.x.toFixed(2)}, Y: {selectedNode.position_relative.y.toFixed(2)}</p>
                         </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <JsonViewer data={networkData} />
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-md mx-auto space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Hardware Connection</h2>
              <p className="text-sm text-gray-500">Connect to the ESP32 Master Node</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-center gap-3">
                  <Database size={20} className="text-[#0052CC]" />
                  <div>
                    <p className="font-semibold text-sm text-gray-900">Mock Data Mode</p>
                    <p className="text-xs text-gray-600">Synthetic data; hardware mode requires local HTTP</p>
                  </div>
                </div>
                <button disabled={location.protocol === "https:"} aria-label="Toggle simulation mode" aria-pressed={config.useMock} onClick={() => setConfig({...config, useMock: !config.useMock})} className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${config.useMock ? 'bg-[#0052CC]' : 'bg-gray-300'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${config.useMock ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </button>
              </div>

              <div className={`space-y-4 ${config.useMock ? 'opacity-50 pointer-events-none' : ''}`}>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wider">ESP32 IP Address</label>
                  <input type="text" value={config.ip} onChange={(e) => setConfig({...config, ip: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm outline-none focus:ring-2 focus:ring-[#0052CC]/50" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wider">Endpoint</label>
                  <input type="text" value={config.endpoint} onChange={(e) => setConfig({...config, endpoint: e.target.value})} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm outline-none focus:ring-2 focus:ring-[#0052CC]/50" />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <nav className="bg-white border-t border-[#E5E7EB] px-6 py-3 flex justify-between items-center fixed bottom-0 w-full z-20 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        {[
          { id: 'home', icon: Activity, label: 'Dashboard' },
          { id: 'mesh', icon: MapIcon, label: 'Topology' },
          { id: 'settings', icon: Settings, label: 'Config' },
        ].map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); if (tab.id === 'mesh') setDataMode('mesh'); }} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === tab.id || (tab.id === 'mesh' && activeTab === 'data') ? 'text-[#0052CC]' : 'text-gray-400 hover:text-gray-600'}`}>
            <tab.icon size={24} />
            <span className="text-[10px] font-semibold">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
