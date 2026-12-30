<p align="center">
  <a href="README.md"><img src="logo.png" alt="Back to the README" width="90"></a>
</p>

<h1 align="center">Setup Guide</h1>

<p align="center">
  <a href="#files"><img src="screenshots/buttons/files.svg" width="134" height="40" alt="Files"></a>
  <a href="#cards"><img src="screenshots/buttons/cards.svg" width="134" height="40" alt="Cards"></a>
  <a href="#extras"><img src="screenshots/buttons/extras.svg" width="134" height="40" alt="Extras"></a>
  <a href="FEATURES.md"><img src="screenshots/buttons/all-features.svg" width="134" height="40" alt="All Features"></a>
</p>

## Steps

1. Copy the `.yaml`, `.css` and `.js` files into your Homepage `config` folder.
2. Copy `.env.example` to `.env`, fill in what you use, and add `env_file: .env` to your compose file. Homepage swaps every `{{HOMEPAGE_VAR_...}}` in the YAML for the matching variable.
3. Delete the services you don't run from `services.yaml`, and any empty groups from the `layout` in `settings.yaml`.
4. In `widgets.yaml`, set your location, and point the disks at folders mounted in the container (`/data` and `/usb` here).
5. Mount a folder at `/app/public/images` (for example `./images:/app/public/images`) and copy the whole `icons` folder into it.
6. Run `docker compose up -d`.

> [!TIP]
> The weather needs a free [OpenWeatherMap](https://openweathermap.org/) key in `HOMEPAGE_VAR_OPENWEATHERMAP_API_KEY`. To do without one, swap the widget for Homepage's `openmeteo`.

> [!NOTE]
> The background photo isn't included: put your own at `images/backgrounds/mountain.jpg`. Homepage only serves pictures that were there when it started, so restart it after adding any.

## Files

| File | What It Does |
|---|---|
| `settings.yaml` | Layout, tabs and theme |
| `services.yaml` | Every service and its widgets |
| `widgets.yaml` | The menu bar: lion, title, weather, date, time and disks |
| `custom.css` | The whole look |
| `custom.js` | Everything that moves or updates: Live Activities, folder buttons, banners, trend lines, weather and the phone layout |
| `.env.example` | Every variable the config uses, with no values |
| `icons/` | The icon set, also as a zip |
| `extras/` | Helpers and matching styles, see [Extras](#extras) |

## Cards

These cards need something extra. Open the ones you use.

<details>
<summary><strong>UniFi & Two-Row Cards</strong></summary>

UniFi, Komodo, Gotify, Gatus and Beszel show a second row from a second widget on the same card.

UniFi's second row comes from Home Assistant's UniFi Network integration, through a long-lived token in `HOMEPAGE_VAR_HOME_ASSISTANT_TOKEN`. A non-admin user is enough. Rename the `sensor.<ssid>_clients` entities to your own Wi-Fi networks, and add `sensor.unifi_gear_online` as a template helper listing your gateway, access points and switches:

```jinja
{% set gear = ['sensor.gateway_state', 'sensor.ap_living_room_state', 'sensor.switch_office_state'] %}
{{ gear | select('is_state', 'connected') | list | count }}/{{ gear | count }}
```

</details>

<details>
<summary><strong>Home Assistant</strong></summary>

All six figures are template helpers: Lights On, Aircons On, Fans On, People Home, Server Cost and HA Updates.

Server Cost is the monthly cost of the servers' power. It needs a Statistics helper (`sensor.server_power_24h_average`, the mean of your power sensor over 24 hours) and your tariff in `input_number.electricity_tariff`:

```jinja
{%- set w = states('sensor.server_power_24h_average') | float(none) -%}
{%- set t = states('input_number.electricity_tariff') | float(none) -%}
{{ (w / 1000 * 24 * 30 * t) | round(2) if w is not none and t is not none else none }}
```

HA Updates counts the updates waiting:

```jinja
{{ states.update | selectattr('state', 'eq', 'on') | list | count }}
```

</details>

<details>
<summary><strong>Gotify</strong></summary>

The card shows the newest message, the app it came from and when it arrived.

- Messages only carry the app's id. Fill the `remap` list under the card with your own apps, and `NOTE_APPS` in `custom.js` for the banners.
- The arrival time comes from the file that `extras/gotify-count.sh` writes.

</details>

<details>
<summary><strong>Gatus</strong></summary>

The second row shows whether each server is up. Homepage can only pick Gatus checks by their position, which shifts when you add one, so `extras/gatus-servers.py` writes them to a file by name. Change the names under the card to your own checks.

</details>

<details>
<summary><strong>Beszel & Trend Lines</strong></summary>

Both come from `extras/beszel-summary.py`, a small service that logs in to Beszel with the widget's user. It serves the busiest system and the fullest disk at `/`, and 24 hours of CPU and memory at `/history`. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.

</details>

<details>
<summary><strong>Live Activities</strong></summary>

Each box is a small block in `LIVE_SOURCES` in `custom.js`. They read through Homepage's own proxy, so no keys reach the browser.

- **Home Assistant:** the card carries four hidden widgets with the entities to watch (washer, doors, gate, blinds, sun, vacuum, Spotify, calendars), as each widget returns at most four readings. Rename them to yours; Spotify accounts are named "Spotify <name>".
- **Komodo:** two hidden widgets list every stack and container, so a box can say which one is down. Keep `params: {limit: 0}`, or Komodo only answers with the first 50.
- **Football:** set your team in `LIVE_TEAM`. Scores and club badges come from ESPN.

</details>

<details>
<summary><strong>Gameweek Results</strong></summary>

The button sits over the Premier League table, the iframe with class `epl`. Keep that class, or point `gwButton()` in `custom.js` at your own card.

Fantasy Premier League says which gameweek is on. A browser can't read its API, so the Home Assistant card carries one more hidden widget that reads `https://fantasy.premierleague.com/api/event-status/` (index 7). ESPN gives the scores.

</details>

<details>
<summary><strong>Folder Buttons, Disks & Currency</strong></summary>

All in `custom.js`:

- **Folder buttons:** list your bookmark groups in `STACKS`, and give each a symbol and colour in `STACK_LOOK`.
- **Disks:** rename the ones in `DISKS` to match your labels.
- **Currency:** `currency()` shows Singapore dollars as `$`. Change or remove it for your own.

</details>

## Extras

Each file starts with its own instructions.

| File | What It Does |
|---|---|
| `home-assistant-glass-embed.js` | The glass look for Home Assistant dashboards shown inside Homepage. Home Assistant itself looks unchanged |
| `home-assistant-touch-spring.js` | An iOS-style press and bounce for tiles on phones and wall tablets |
| `glance-glass.css` | The same look for [Glance](https://github.com/glanceapp/glance) |
| `beszel-summary.py` | The Beszel card's second row and the trend lines |
| `gotify-count.sh` | When Gotify's newest message arrived, plus its real counts |
| `gatus-servers.py` | Each Gatus check's state by name |
