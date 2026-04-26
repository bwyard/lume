// ─── Device Transport Types ───────────────────────────────────────────────────

export type DeviceTransport =
  | 'rest' // Govee, LIFX, WiZ, Kasa — HTTP REST
  | 'lan' // Govee LAN, WLED — local UDP/HTTP
  | 'ble' // Govee BLE, some Hue — Bluetooth
  | 'matter' // Hue, Nanoleaf, newer Govee — Matter/Thread
  | 'zigbee' // Hue classic, many others — via hub
  | 'dmx' // pro fixtures — DMX512 protocol
  | 'artnet' // DMX over UDP/IP
  | 'sacn' // streaming ACN — DMX over IP
  | 'knx' // European building automation
  | 'dali' // commercial buildings — digital addressable
  | 'wled' // WLED open source firmware
  | 'tuya' // Tuya local API
  | 'hue-bridge' // Philips Hue bridge local API
  | 'lutron' // Lutron Caséta/RadioRA
  | 'midi' // MIDI lighting control
  | 'osc' // Open Sound Control — live performance/AV
  | 'mqtt' // MQTT broker — Tasmota, Shelly, Zigbee2MQTT, Home Assistant
  | 'zwave' // Z-Wave — Fibaro, Vera, SmartThings hubs
  | 'serial' // generic RS-485/USB-serial (non-DMX serial devices)
  | 'http'; // generic local HTTP
