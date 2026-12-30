<p align="center">
  <a href="README.md"><img src="screenshots/banner-cards.webp" alt="Cards: The Ones That Need Something Extra"></a>
</p>

<p align="center">
  <a href="SETUP.md"><img src="screenshots/buttons/setup-guide.svg" width="162" height="40" alt="Full Setup Guide"></a>
</p>

## <img src="screenshots/chips/app-ubiquiti-unifi.svg" width="30" height="36" align="absmiddle" alt=""> UniFi & Two-Row Cards

UniFi, Komodo, Gotify, Gatus and Beszel show a second row from a second widget on the same card.

UniFi's second row comes from Home Assistant's UniFi Network integration, through a long-lived token in `HOMEPAGE_VAR_HOME_ASSISTANT_TOKEN`. A non-admin user is enough. Rename the `sensor.<ssid>_clients` entities to your own Wi-Fi networks, and add `sensor.unifi_gear_online` as a template helper listing your gateway, access points and switches:

```jinja
{% set gear = ['sensor.gateway_state', 'sensor.ap_living_room_state', 'sensor.switch_office_state'] %}
{{ gear | select('is_state', 'connected') | list | count }}/{{ gear | count }}
```

## <img src="screenshots/chips/app-home-assistant.svg" width="30" height="36" align="absmiddle" alt=""> Home Assistant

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

## <img src="screenshots/chips/app-gotify.svg" width="30" height="36" align="absmiddle" alt=""> Gotify

The card shows the newest message, the app it came from and when it arrived.

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/label.svg" width="40" height="72" alt=""><strong>App Names</strong><br>Messages only carry the app's id. Fill the <code>remap</code> list under the card with your own apps,<br>and <code>NOTE_APPS</code> in <code>custom.js</code> for the banners.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/clock.svg" width="40" height="48" alt=""><strong>Arrival Time</strong><br>Comes from the file that <a href="extras/gotify-count.sh"><code>extras/gotify-count.sh</code></a> writes.</td>
  </tr>
</table>

## <img src="screenshots/chips/app-gatus.svg" width="30" height="36" align="absmiddle" alt=""> Gatus

The second row shows whether each server is up. Homepage can only pick Gatus checks by their position, which shifts when you add one, so [`extras/gatus-servers.py`](extras/gatus-servers.py) writes them to a file by name. Change the names under the card to your own checks.

## <img src="screenshots/chips/app-beszel.svg" width="30" height="36" align="absmiddle" alt=""> Beszel & Trend Lines

Both come from [`extras/beszel-summary.py`](extras/beszel-summary.py), a small service that logs in to Beszel with the widget's user. It serves the busiest system and the fullest disk at `/`, and 24 hours of CPU and memory at `/history`. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.

## <img src="screenshots/chips/live.svg" width="30" height="36" align="absmiddle" alt=""> Live Activities

Each box is a small block in `LIVE_SOURCES` in `custom.js`. They read through Homepage's own proxy, so no keys reach the browser.

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/app-home-assistant.svg" width="40" height="96" alt=""><strong>Home Assistant</strong><br>Four hidden widgets on the card list what to watch: washer, doors, gate, blinds, sun, vacuum,<br>Spotify and calendars. Rename the entities to yours. A widget returns at most four readings,<br>and Spotify accounts are named <code>Spotify &lt;name&gt;</code>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/app-komodo.svg" width="40" height="72" alt=""><strong>Komodo</strong><br>Two hidden widgets list every stack and container, so a box can say which one is down.<br>Keep <code>params: {limit: 0}</code>, or Komodo only answers with the first 50.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/gameweek.svg" width="40" height="48" alt=""><strong>Football</strong><br>Set your team in <code>LIVE_TEAM</code>. Scores and club badges come from ESPN.</td>
  </tr>
</table>

## <img src="screenshots/chips/gameweek.svg" width="30" height="36" align="absmiddle" alt=""> Gameweek Results

The button sits over the Premier League table, the iframe with class `epl`. Keep that class, or point `gwButton()` in `custom.js` at your own card.

Fantasy Premier League says which gameweek is on. A browser can't read its API, so the Home Assistant card carries one more hidden widget that reads `https://fantasy.premierleague.com/api/event-status/` (index 7). ESPN gives the scores.

## <img src="screenshots/chips/folders.svg" width="30" height="36" align="absmiddle" alt=""> Folder Buttons, Disks & Currency

All in `custom.js`:

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/folders.svg" width="40" height="48" alt=""><strong>Folder Buttons</strong><br>List your bookmark groups in <code>STACKS</code>, with a symbol and colour each in <code>STACK_LOOK</code>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/disk.svg" width="40" height="48" alt=""><strong>Disks</strong><br>Rename the ones in <code>DISKS</code> to match your labels.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/cash.svg" width="40" height="48" alt=""><strong>Currency</strong><br><code>currency()</code> shows Singapore dollars as <code>$</code>. Change or remove it for your own.</td>
  </tr>
</table>
