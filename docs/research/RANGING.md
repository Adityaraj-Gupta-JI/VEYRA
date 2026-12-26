# Wireless ranging candidates

| Method | Observable | Advantages | Limitations |
|---|---|---|---|
| Wi-Fi RSSI | Received power | Existing ESP32 draft | Multipath, antenna orientation, calibration |
| BLE RSSI | Received power | Low-power discovery candidate | Same distance ambiguity; advertising cadence |
| Wi-Fi FTM | Round-trip timing | Potentially better range estimates | Compatible initiator/responder and firmware required; NLOS bias |
| UWB | Time of flight | Fine timing potential | Additional hardware, antenna and regulatory constraints |

The draft uses d=10^((-45−RSSI)/25), equivalent to reference −45 dBm at 1 m and path-loss exponent 2.5. These are assumptions, not fitted parameters. Fit RSSI(d)=A−10n log10(d) on calibration data, then evaluate on separate held-out runs. Report error by distance, orientation and LOS/NLOS condition. RSSI alone is not a reliable obstacle detector. FTM and UWB do not automatically provide bearing or eliminate multipath.

Select technology after confirming exact board, chipset, SDK and role support in vendor documentation. No accuracy, cost or range guarantee is established here.
