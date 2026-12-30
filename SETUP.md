<p align="center">
  <a href="README.md"><img src="screenshots/banner-setup.webp" alt="Setup Guide: From a Plain Homepage to This One"></a>
</p>

<p align="center">
  <a href="#files"><img src="screenshots/buttons/files.svg" width="134" height="40" alt="Files"></a>
  <a href="#cards"><img src="screenshots/buttons/cards.svg" width="134" height="40" alt="Cards"></a>
  <a href="#extras"><img src="screenshots/buttons/extras.svg" width="134" height="40" alt="Extras"></a>
  <a href="FEATURES.md"><img src="screenshots/buttons/all-features.svg" width="134" height="40" alt="All Features"></a>
</p>

## Steps

<table>
  <tr>
    <td width="66"><img src="screenshots/chips/step-1.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Copy the Files</strong><br>Put the <code>.yaml</code>, <code>.css</code> and <code>.js</code> files in your Homepage <code>config</code> folder.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/step-2.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Fill In Your Details</strong><br>Copy <code>.env.example</code> to <code>.env</code>, fill in what you use, and add <code>env_file: .env</code> to your compose file. Homepage swaps every <code>{{HOMEPAGE_VAR_...}}</code> in the YAML for the matching variable.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/step-3.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Remove What You Don't Run</strong><br>Delete those services from <code>services.yaml</code>, and any empty groups from the <code>layout</code> in <code>settings.yaml</code>.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/step-4.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Set Your Location & Disks</strong><br>Both are in <code>widgets.yaml</code>. Point the disks at folders mounted in the container (<code>/data</code> and <code>/usb</code> here).</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/step-5.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Add the Icons</strong><br>Mount a folder at <code>/app/public/images</code> (for example <code>./images:/app/public/images</code>) and copy the whole <code>icons</code> folder into it.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/step-6.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Start It</strong><br>Run <code>docker compose up -d</code>.</td>
  </tr>
</table>

> [!TIP]
> The weather needs a free [OpenWeatherMap](https://openweathermap.org/) key in `HOMEPAGE_VAR_OPENWEATHERMAP_API_KEY`. To do without one, swap the widget for Homepage's `openmeteo`.

> [!NOTE]
> The background photo isn't included: put your own at `images/backgrounds/mountain.jpg`. Homepage only serves pictures that were there when it started, so restart it after adding any.

## Files

<table>
  <tr>
    <td width="66"><img src="screenshots/chips/layout.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><code>settings.yaml</code></strong><br>Layout, tabs and theme</td>
    <td width="66"><img src="screenshots/chips/services.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><code>services.yaml</code></strong><br>Every service and its widgets</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/menubar.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><code>widgets.yaml</code></strong><br>The menu bar: lion, title, weather, date, time and disks</td>
    <td width="66"><img src="screenshots/chips/glass.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><code>custom.css</code></strong><br>The whole look</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/code.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><code>custom.js</code></strong><br>Everything that moves or updates, and the phone layout</td>
    <td width="66"><img src="screenshots/chips/key.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><code>.env.example</code></strong><br>Every variable the config uses, with no values</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/icons.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><a href="icons/"><code>icons/</code></a></strong><br>The icon set, also as a zip</td>
    <td width="66"><img src="screenshots/chips/puzzle.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong><code>extras/</code></strong><br>Helpers and matching styles, see <a href="#extras">Extras</a></td>
  </tr>
</table>

## Cards

These cards need something extra. Open the ones you use.

<details>
<summary><img src="icons/colour/ubiquiti-unifi.svg" width="28" height="28" align="absmiddle" alt=""> <strong>UniFi & Two-Row Cards</strong></summary>

UniFi, Komodo, Gotify, Gatus and Beszel show a second row from a second widget on the same card.

UniFi's second row comes from Home Assistant's UniFi Network integration, through a long-lived token in `HOMEPAGE_VAR_HOME_ASSISTANT_TOKEN`. A non-admin user is enough. Rename the `sensor.<ssid>_clients` entities to your own Wi-Fi networks, and add `sensor.unifi_gear_online` as a template helper listing your gateway, access points and switches:

```jinja
{% set gear = ['sensor.gateway_state', 'sensor.ap_living_room_state', 'sensor.switch_office_state'] %}
{{ gear | select('is_state', 'connected') | list | count }}/{{ gear | count }}
```

</details>

<details>
<summary><img src="icons/colour/home-assistant.svg" width="28" height="28" align="absmiddle" alt=""> <strong>Home Assistant</strong></summary>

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
<summary><img src="icons/colour/gotify.svg" width="28" height="28" align="absmiddle" alt=""> <strong>Gotify</strong></summary>

The card shows the newest message, the app it came from and when it arrived.

- Messages only carry the app's id. Fill the `remap` list under the card with your own apps, and `NOTE_APPS` in `custom.js` for the banners.
- The arrival time comes from the file that `extras/gotify-count.sh` writes.

</details>

<details>
<summary><img src="icons/colour/gatus.svg" width="28" height="28" align="absmiddle" alt=""> <strong>Gatus</strong></summary>

The second row shows whether each server is up. Homepage can only pick Gatus checks by their position, which shifts when you add one, so `extras/gatus-servers.py` writes them to a file by name. Change the names under the card to your own checks.

</details>

<details>
<summary><img src="icons/colour/beszel.svg" width="28" height="28" align="absmiddle" alt=""> <strong>Beszel & Trend Lines</strong></summary>

Both come from `extras/beszel-summary.py`, a small service that logs in to Beszel with the widget's user. It serves the busiest system and the fullest disk at `/`, and 24 hours of CPU and memory at `/history`. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.

</details>

<details>
<summary><img src="screenshots/chips/live.svg" width="28" height="28" align="absmiddle" alt=""> <strong>Live Activities</strong></summary>

Each box is a small block in `LIVE_SOURCES` in `custom.js`. They read through Homepage's own proxy, so no keys reach the browser.

- **Home Assistant:** the card carries four hidden widgets with the entities to watch (washer, doors, gate, blinds, sun, vacuum, Spotify, calendars), as each widget returns at most four readings. Rename them to yours; Spotify accounts are named "Spotify <name>".
- **Komodo:** two hidden widgets list every stack and container, so a box can say which one is down. Keep `params: {limit: 0}`, or Komodo only answers with the first 50.
- **Football:** set your team in `LIVE_TEAM`. Scores and club badges come from ESPN.

</details>

<details>
<summary><img src="screenshots/chips/gameweek.svg" width="28" height="28" align="absmiddle" alt=""> <strong>Gameweek Results</strong></summary>

The button sits over the Premier League table, the iframe with class `epl`. Keep that class, or point `gwButton()` in `custom.js` at your own card.

Fantasy Premier League says which gameweek is on. A browser can't read its API, so the Home Assistant card carries one more hidden widget that reads `https://fantasy.premierleague.com/api/event-status/` (index 7). ESPN gives the scores.

</details>

<details>
<summary><img src="screenshots/chips/folders.svg" width="28" height="28" align="absmiddle" alt=""> <strong>Folder Buttons, Disks & Currency</strong></summary>

All in `custom.js`:

- **Folder buttons:** list your bookmark groups in `STACKS`, and give each a symbol and colour in `STACK_LOOK`.
- **Disks:** rename the ones in `DISKS` to match your labels.
- **Currency:** `currency()` shows Singapore dollars as `$`. Change or remove it for your own.

</details>

## Extras

Each file starts with its own instructions.

<table>
  <tr>
    <td width="66"><img src="icons/colour/home-assistant.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Glass for Home Assistant</strong><br><a href="extras/home-assistant-glass-embed.js"><code>home-assistant-glass-embed.js</code></a><br>For dashboards shown inside Homepage. Home Assistant itself looks unchanged.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/touch.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Touch Bounce</strong><br><a href="extras/home-assistant-touch-spring.js"><code>home-assistant-touch-spring.js</code></a><br>An iOS-style press and bounce for tiles on phones and wall tablets.</td>
  </tr>
  <tr>
    <td width="66"><img src="icons/colour/glance.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Glass for Glance</strong><br><a href="extras/glance-glass.css"><code>glance-glass.css</code></a><br>The same look for <a href="https://github.com/glanceapp/glance">Glance</a>.</td>
  </tr>
  <tr>
    <td width="66"><img src="icons/colour/beszel.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Beszel Summary</strong><br><a href="extras/beszel-summary.py"><code>beszel-summary.py</code></a><br>The card's second row and the trend lines.</td>
  </tr>
  <tr>
    <td width="66"><img src="icons/colour/gotify.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Gotify Counts</strong><br><a href="extras/gotify-count.sh"><code>gotify-count.sh</code></a><br>When the newest message arrived, plus the real counts.</td>
  </tr>
  <tr>
    <td width="66"><img src="icons/colour/gatus.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Gatus Servers</strong><br><a href="extras/gatus-servers.py"><code>gatus-servers.py</code></a><br>Each check's state by name.</td>
  </tr>
</table>
