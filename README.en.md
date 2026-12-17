# Changgong Industries

[한국어](README.md) | **English**

**Next-generation hypersonic aerospace flight system by Changgong Industries**

Changgong flies a single airframe from a runway takeoff through the atmosphere, into orbit, across interstellar space at faster-than-light speed, and down onto the Moon and Mars.
It runs on measured satellite imagery and terrain elevation data, and after the first visit it works without a network connection.

- **Live:** https://haewooo.github.io/changgong/
- **Install:** on iPad, open it in Safari and choose "Add to Home Screen". On a laptop, choose "Install app" in the Chrome or Edge address bar.

---

## Features

- **Measured Earth**: fly over real satellite imagery and terrain elevation. There are no boundaries, and the administrative area below you is shown at the top left of the screen.
- **Takeoff and landing**: take off from the Gimpo runway. Lower the landing gear and approach below the landing speed to touch down anywhere on land.
- **Vertical takeoff and landing (VTOL)**: press H to lift straight off a runway or any terrain, hover, and set down vertically. On the Moon and Mars, turn on descent guidance in orbit and come down slowly to land.
- **Combined propulsion (TBCC)**: turbofan, afterburner, ramjet and scramjet switch automatically with speed and air density, and an antimatter drive takes over at high altitude. There is no altitude limit.
- **Warp boost**: ignites the scramjets in stages for maximum thrust. The cooldown can be turned off in Settings.
- **Retro thrusters**: where the air is too thin for the airbrake (high altitude, Mars, the Moon), B fires forward-facing nozzles by the nose to slow down.
- **Airframe buffet**: the airframe shakes as it really would from transonic shocks, flow separation near the stall, the landing gear and airbrake, and fast low-level flight, carried through sound and gamepad rumble. It can be turned off in Settings.
- **Spaceflight**: fly freely among the planets and moons at their real positions for today's date, and among 28,000 stars placed at their real distances.
- **Faster-than-light travel (warp)**: slows near bodies and accelerates in interstellar space, up to a billion times the speed of light. Hitting a body during warp destroys the airframe. Approaching Earth, the Moon or Mars hands over to measured terrain so you can land.
- **Search and navigation**: press T to search for a place or address and set it as the destination, then fly there with the autopilot (Y) or jump there at once.
- **Instrument landing (ILS)**: built on the real positions of about 6,700 runways worldwide, the HUD shows the runway outline and localizer and glideslope guidance on approach. Set an airport (for example Gimpo or ICN) as the destination with T and turn on the autopilot: it joins the approach, descends, lowers the gear and lands. If it leaves the approach path, it goes around and tries again.
- **World map**: tap the minimap or press O. It shows your position and administrative area, the path flown and the destination, and can be zoomed and panned.
- **Ground proximity warning (GPWS)**: real aircraft warning voices ("Pull up", "Bank angle", altitude callouts and more).
- **Also**: Korean, English and Japanese; fighter HUD; cockpit view; radar minimap; missiles; ejection; OSM 3D buildings; rebindable keys; gamepad and touch controls.

## Controls

| Key | Action |
|---|---|
| W / ↑ | Nose up |
| S / ↓ | Nose down |
| A / ← | Turn left |
| D / → | Turn right |
| Mouse | Fly (toggle with M) |
| Space | Throttle up (afterburner above 100%) |
| Shift / Q | Throttle down |
| E | Plasma shield on/off |
| R | Warp boost (warp in space) |
| N | Switch to the antimatter drive manually |
| G | Landing gear |
| B | Brake · airbrake · retro thrusters (high altitude, Mars, space) |
| H | Vertical takeoff and landing (VTOL) |
| X | Space flight assist (FA) on/off |
| Y | Autopilot (aligns to the target in space) |
| T | Destination (planets, stars, places and airports on Earth) |
| K | In space, return to the terrain of the nearest planet |
| L | Fire missile (2 per sortie) |
| Z twice | Eject |
| C | Switch view (chase · cockpit) |
| V (hold, move mouse) | Look around |
| J | Minimap on/off |
| O | World map |
| M | Mouse flying on/off |
| F | Full screen |
| P / Esc | Menu |

Keys can be changed under Pause → Controls. Gamepads are supported; on iPad you fly with on-screen buttons, which can be hidden in Settings.

## This repository

This repository holds only the built app files for deployment, served with GitHub Pages.

## Technology and data sources

- CesiumJS (Apache 2.0), Three.js (MIT), glTF Transform
- Imagery: Sentinel-2 cloudless by EOX (CC BY 4.0, contains Copernicus Sentinel data), Esri World Imagery (online only, never stored), NASA Blue Marble / Black Marble
- Terrain: Mapzen Terrain Tiles (AWS Open Data); the Moon and Mars from NASA PDS (LRO LOLA, MGS MOLA) and NASA Trek
- Stars: HYG database (David Nash, CC BY-SA 4.0)
- Place names: Natural Earth, southkorea-maps (Statistics Korea boundaries)
- Buildings: OpenStreetMap (ODbL)
- Runways: OurAirports (public domain)
- GPWS recordings: streamed at run time from the GeoFS community collections (tylerbmusic, ISA1716) and not included in the app. Phrases without a recording use voices made with Kokoro TTS.
- Airframe: "Emerald Horizon Rising", a model made with Meshy (CC BY 4.0)
- Ejection seat and pilot, parachute, missile: models made by the project author with Meshy
- Google 3D cities turn on only with your own Google Maps key and are never stored offline, as its terms require.
