# ESP32 firmware

Draft source uses Arduino ESP32 WiFi, WebServer, HTTPClient and ArduinoJson v7. IS_MASTER selects SoftAP or station. Default endpoint is 192.168.4.1:80; GET /data and POST /update. One peer only; 2-second update interval and 15-second expiry. RSSI distance uses uncalibrated constants -45 dBm and n=2.5. Battery is simulated and time is uptime. Open AP and unauthenticated updates are lab-only risks. Source recovery, board selection, compile and hardware tests remain pending. Do not flash or expose this design on a production network.
