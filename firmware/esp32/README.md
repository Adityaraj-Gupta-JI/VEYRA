# ESP32 firmware
Two-node lab-only SoftAP/HTTP prototype. No mesh, GPS, battery sensing or physical validation. RSSI uses an uncalibrated log-distance model and assumes the peer is on the positive X axis.

Install PlatformIO Core or the VS Code extension. Copy `include/config.example.h` to `include/config.local.h` and set a unique WPA password (8–63 characters) and peer token (at least 16 characters). Use identical values on both boards. Never commit the local file. Default board is generic ESP32 Dev Module; adjust for actual hardware.

From this directory run `pio run -e master` and `pio run -e peer`. Upload separately using `pio run -e master -t upload` and `pio run -e peer -t upload` with the correct board connected. Connect the computer to VEYRA_LAB and open the local dashboard at http://localhost:5173. GET /data is read-only; POST /update uses a shared token. HTTP is not encrypted at application level; use an isolated lab only. Browser CORS permits localhost:5173 only; browser local-network restrictions may still apply. Peer expires after 15 seconds. Compile and physical tests remain pending.
