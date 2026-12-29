# 🚌 ميكروباص بورسعيد — Microbus Port Said

**Live:** https://stevegit22.github.io/microbus-portsaid/
**Repo:** https://github.com/stevegit22/microbus-portsaid

People in Port Said sometimes pay a taxi 22–33 EGP for a trip the microbus
(servees) does for **6 EGP**. This app tells you which microbus to ride,
where to stand, what sign to look for, and how much to pay the driver.

## Features

- 🤖 **AI assistant** — ask in Egyptian Arabic, Franco, or English:
  «أنا في الزهور عايز أروح المعدية» / `ana fel amin 3ayez aro7 5000`.
  It answers with the line, where to stand, the direction sign, the fare,
  stops passed, a transfer if needed, and how much you saved vs taxi.
- 📍 **GPS "I am here"** — finds your nearest place and microbus stop and
  sets it as your starting point.
- 🚌 **All routes** — every line with stops, both directions, and fare;
  search by area or line name, no chat needed.
- 🗺️ **Real street map** of Port Said / Port Fouad with all routes drawn.
  Press a route and only that route shows, with an animated bus.
- 📍 **246 places** — districts, streets (23 December, El Amin, Kasri…),
  landmarks and famous shops (Ferial Garden, Farghaly Juice, Salt Mountain…),
  each routed via its nearest stop.
- ⭐ **Favourites** — save home / school / work and custom places
  (stored on your device only).
- 📲 **Share trip** — send your trip by WhatsApp, copy it, or use the
  phone's share sheet.
- 🌙 **Night mode** — remembered on your device.
- ⚠️ **Report a mistake** — wrong fare or route? Send a report by
  WhatsApp or email, or copy it. No account, no server.
- 🎤 **Voice in / 🔊 voice out** where the browser supports it.
- 📴 **Works offline** — the whole app (map, routes, fares, places) is
  inside one file, so after it opens once it works with no internet.
  Add it to your home screen to install it like an app.

## Fares (official, December 2026)

| Trip | Fare |
| --- | --- |
| Inside the governorate (microbus) | 6 EGP |
| Internal transport | 5.5 EGP |
| Port Said – Port Fouad | 9 EGP |
| Emirati District – El Zohour | 6.5 EGP |
| Emirati District – Aswan St | 7 EGP |
| Qabouti / 44 buildings | 11 EGP |
| Deiba | 18 EGP |
| Shadr – Azzam | 27 EGP |
| Taxi (for comparison) | 22 / 27.5 / 33 EGP |

> ⚠️ Stop names/locations are approximate examples to explain the idea —
> always check the sign and ask the driver before you ride. Fares above are
> the official December 2026 tariff.

## Files

- `index.html` — the whole app in one file (HTML/CSS/JS, embedded map).
- `logo.svg` — flat bus-front logo.
- `sw.js` — service worker that caches the app for offline use when hosted.

No build step, no dependencies, no tracking. Just open `index.html`.

Made by **Steven** — part of [Steven Apps](https://stevegit22.github.io/steven-apps/)
(CashVelo · Taleb Go · Baladna · Microbus Port Said).
