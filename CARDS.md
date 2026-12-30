<p align="center">
  <a href="README.md"><img src="screenshots/banner-cards.webp" alt="Cards: The Ones That Need Something Extra"></a>
</p>

<p align="center">
  <a href="SETUP.md"><img src="screenshots/buttons/setup-guide.svg" width="162" height="40" alt="Full Setup Guide"></a>
</p>

## UniFi & Two-Row Cards

UniFi, Komodo, Gotify, Gatus and Beszel show a second row from a second widget on the same card.

UniFi's second row comes from Home Assistant's UniFi Network integration, through a long-lived token in `HOMEPAGE_VAR_HOME_ASSISTANT_TOKEN`. A non-admin user is enough. Rename the `sensor.<ssid>_clients` entities to your own Wi-Fi networks, and add `sensor.unifi_gear_online` as a template helper listing your gateway, access points and switches:

```jinja
{% set gear = ['sensor.gateway_state', 'sensor.ap_living_room_state', 'sensor.switch_office_state'] %}
{{ gear | select('is_state', 'connected') | list | count }}/{{ gear | count }}
```

## Home Assistant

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

## Gotify

The card shows the newest message, the app it came from and when it arrived.

- Messages only carry the app's id. Fill the `remap` list under the card with your own apps, and `NOTE_APPS` in `custom.js` for the banners.
- The arrival time comes from the file that `extras/gotify-count.sh` writes.

## Gatus

The second row shows whether each server is up. Homepage can only pick Gatus checks by their position, which shifts when you add one, so `extras/gatus-servers.py` writes them to a file by name. Change the names under the card to your own checks.

## Beszel & Trend Lines

Both come from `extras/beszel-summary.py`, a small service that logs in to Beszel with the widget's user. It serves the busiest system and the fullest disk at `/`, and 24 hours of CPU and memory at `/history`. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.

## Live Activities

Each box is a small block in `LIVE_SOURCES` in `custom.js`. They read through Homepage's own proxy, so no keys reach the browser.

- **Home Assistant:** the card carries four hidden widgets with the entities to watch (washer, doors, gate, blinds, sun, vacuum, Spotify, calendars), as each widget returns at most four readings. Rename them to yours; Spotify accounts are named `Spotify <name>`.
- **Komodo:** two hidden widgets list every stack and container, so a box can say which one is down. Keep `params: {limit: 0}`, or Komodo only answers with the first 50.
- **Football:** set your team in `LIVE_TEAM`. Scores and club badges come from ESPN.

## Gameweek Results

The button sits over the Premier League table, the iframe with class `epl`. Keep that class, or point `gwButton()` in `custom.js` at your own card.

Fantasy Premier League says which gameweek is on. A browser can't read its API, so the Home Assistant card carries one more hidden widget that reads `https://fantasy.premierleague.com/api/event-status/` (index 7). ESPN gives the scores.

## Folder Buttons, Disks & Currency

All in `custom.js`:

- **Folder buttons:** list your bookmark groups in `STACKS`, and give each a symbol and colour in `STACK_LOOK`.
- **Disks:** rename the ones in `DISKS` to match your labels.
- **Currency:** `currency()` shows Singapore dollars as `$`. Change or remove it for your own.
