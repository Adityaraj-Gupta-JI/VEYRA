#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <math.h>
#if __has_include("config.local.h")
#include "config.local.h"
#else
#include "config.example.h"
#endif
#ifndef VEYRA_MASTER
#define VEYRA_MASTER 1
#endif
constexpr char SSID[] = "VEYRA_LAB";
WebServer server(80);
int peerRssi = 0;
uint32_t lastSeen = 0, lastAttempt = 0;
bool peerSeen = false, ready = false;
float distanceM(int rssi) { return powf(10.0f, (-45.0f-rssi)/25.0f); }
void addNode(JsonArray nodes, const char* id, const char* role, float x) {
  JsonObject n = nodes.add<JsonObject>();
  n["id"]=id; n["role"]=role;
  n["position_relative"]["x"]=x; n["position_relative"]["y"]=0;
  n["status"]["battery_pct"]=nullptr; n["status"]["is_active"]=true;
}
void setup() {
  Serial.begin(115200);
  if (String(VEYRA_WIFI_PASSWORD)=="REPLACE_ME" || strlen(VEYRA_WIFI_PASSWORD)<8 || strlen(VEYRA_WIFI_PASSWORD)>63 || String(VEYRA_PEER_TOKEN)=="REPLACE_ME" || strlen(VEYRA_PEER_TOKEN)<16) {
    Serial.println("Configure local credentials before use"); return;
  }
  if (VEYRA_MASTER) {
    WiFi.mode(WIFI_AP);
    if (!WiFi.softAP(SSID, VEYRA_WIFI_PASSWORD)) return;
    const char* headers[]={"X-Veyra-Token"}; server.collectHeaders(headers,1);
    server.on("/data",HTTP_GET,[](){
      JsonDocument d; d["schema_version"]="1.0"; d["network_id"]="veyra-lab";
      d["provenance"]="hardware"; d["timestamp_utc"]=nullptr; d["uptime_ms"]=millis();
      d["mapping_context"]["coordinate_system"]="relative_meters";
      d["mapping_context"]["position_basis"]="assumed_x_axis";
      JsonArray nodes=d["nodes"].to<JsonArray>(); JsonArray edges=d["connection_tree"].to<JsonArray>();
      addNode(nodes,"node_A","origin",0);
      if(peerSeen && millis()-lastSeen<15000) {
        float dist=distanceM(peerRssi); addNode(nodes,"node_B","x_axis",dist);
        JsonObject e=edges.add<JsonObject>(); e["edge_id"]="link_A_B"; e["source"]="node_A"; e["target"]="node_B";
        e["metrics"]["distance_m"]=dist; e["metrics"]["rssi_dbm"]=peerRssi; e["metrics"]["method"]="wifi_rssi";
      }
      String out; serializeJson(d,out);
      server.sendHeader("Access-Control-Allow-Origin","http://localhost:5173");
      server.sendHeader("Cache-Control","no-store"); server.send(200,"application/json",out);
    });
    server.on("/update",HTTP_POST,[](){
      if(server.header("X-Veyra-Token")!=VEYRA_PEER_TOKEN) {server.send(403,"text/plain","Forbidden");return;}
      String body=server.arg("plain"); if(body.length()>256 || body.isEmpty()){server.send(400,"text/plain","Invalid body");return;}
      JsonDocument d; if(deserializeJson(d,body) || !d["rssi"].is<int>() || d["rssi"].as<int>() < -127 || d["rssi"].as<int>() >= 0){server.send(400,"text/plain","Invalid RSSI");return;}
      peerRssi=d["rssi"].as<int>(); lastSeen=millis(); peerSeen=true; server.send(200,"application/json","{\"status\":\"ok\"}");
    });
    server.begin(); Serial.println(WiFi.softAPIP());
  } else { WiFi.mode(WIFI_STA); WiFi.begin(SSID,VEYRA_WIFI_PASSWORD); }
  ready=true;
}
void loop(){
  if(!ready){delay(1000);return;}
  if(VEYRA_MASTER){server.handleClient();delay(2);return;}
  if(millis()-lastAttempt<2000){delay(10);return;} lastAttempt=millis();
  if(WiFi.status()!=WL_CONNECTED){WiFi.reconnect();return;}
  JsonDocument d; d["rssi"]=WiFi.RSSI(); String body; serializeJson(d,body);
  HTTPClient http; http.setConnectTimeout(1500); http.setTimeout(1500);
  if(http.begin("http://192.168.4.1/update")){
    http.addHeader("Content-Type","application/json"); http.addHeader("X-Veyra-Token",VEYRA_PEER_TOKEN);
    Serial.printf("POST status: %d\n",http.POST(body)); http.end();
  }
}
