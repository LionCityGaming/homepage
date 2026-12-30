<p align="center">
  <a href="README.md"><img src="logo.png" alt="Back to the README" width="90"></a>
</p>

<h1 align="center">Configuration</h1>

<p align="center">
  <a href="#everything-it-does"><img src="screenshots/buttons/features.svg" width="134" height="40" alt="Features"></a>
  <a href="#setup-in-detail"><img src="screenshots/buttons/setup.svg" width="134" height="40" alt="Setup"></a>
  <a href="#files"><img src="screenshots/buttons/files.svg" width="134" height="40" alt="Files"></a>
  <a href="#tabs"><img src="screenshots/buttons/tabs.svg" width="134" height="40" alt="Tabs"></a>
</p>

<p align="center">
  <a href="#cards"><img src="screenshots/buttons/cards.svg" width="134" height="40" alt="Cards"></a>
  <a href="#address-options"><img src="screenshots/buttons/address-options.svg" width="154" height="40" alt="Address Options"></a>
  <a href="#extras"><img src="screenshots/buttons/extras.svg" width="134" height="40" alt="Extras"></a>
  <a href="#credits"><img src="screenshots/buttons/credits.svg" width="134" height="40" alt="Credits"></a>
</p>

## Everything It Does

<table>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/glass.svg" width="40" height="40" alt=""><br><strong>Liquid Glass</strong><br>See-through cards with a bright top edge, and a clear lens that glides to the open tab.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/wallpaper.svg" width="40" height="40" alt=""><br><strong>A Living Wallpaper</strong><br>Night, dawn, day and dusk, with sun, clouds, rain, storms and stars from the forecast.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/live.svg" width="40" height="40" alt=""><br><strong>Live Activities</strong><br>A service down, a door open, your team's match, the next meeting, the washer, Plex, Spotify or a download.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/folders.svg" width="40" height="40" alt=""><br><strong>Bookmark Folders</strong><br>Your bookmark groups as named buttons under the tabs.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/icons.svg" width="40" height="40" alt=""><br><strong>105 App Icons</strong><br>Outlines in each app's own colours. <a href="icons/">Browse them</a>.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/panels.svg" width="40" height="40" alt=""><br><strong>Matching Panels</strong><br>Home Assistant and Glance wear the same glass, with the styles in <a href="#extras">Extras</a>.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/banners.svg" width="40" height="40" alt=""><br><strong>Notification Banners</strong><br>New Gotify messages slide in like on a Mac. Urgent ones stay until closed.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/gameweek.svg" width="40" height="40" alt=""><br><strong>Gameweek Results</strong><br>Every Premier League match of the week, live.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/trends.svg" width="40" height="40" alt=""><br><strong>Trend Lines & Disks</strong><br>The last 24 hours on the server cards. Disks turn amber at 75% and red at 90%.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/fold.svg" width="40" height="40" alt=""><br><strong>Sections That Fold</strong><br>Click a heading to hide its figures, or use one switch for all.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/search.svg" width="40" height="40" alt=""><br><strong>Glass Search</strong><br>Start typing anywhere to open it.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/quiet.svg" width="40" height="40" alt=""><br><strong>Quiet by Default</strong><br>Healthy apps hide their dot until you hover, and an idle page fades to a dim clock.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/map.svg" width="40" height="40" alt=""><br><strong>A Map Behind the Lion</strong><br>The logo opens any page you like, here a <a href="https://github.com/LionCityGaming/homelab-map">network map that draws itself</a>.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/devices.svg" width="40" height="40" alt=""><br><strong>Laptops & Phones</strong><br>Fewer cards per row on small screens, and phones get their own layout.</td>
  </tr>
</table>

## Setup in Detail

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

## Tabs

| Tab | What's on It |
|---|---|
| **Home** | Servers, a Home Assistant panel, news and exchange rates |
| **Applications** | Every app, in six groups |
| **Calendars** | Calendars, a to-do list, the Premier League, recent downloads and upcoming releases |
| **Bookmarks** | Eight groups of links. Hidden while the folder buttons show, as they hold the same links |
| **Mobile** | Used automatically on phones: three disks, three server cards, then every app as a tile with its status dot |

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

## Address Options

Add these to the Homepage address to try things out. Combine them with `&`, for example `?mood=rain&sky=night`.

| Option | What It Does |
|---|---|
| `?mood=clear` `partly` `cloudy` `rain` `storm` | Shows that weather now |
| `&sky=day` `night` `dawn` `dusk` | The time of day to show it at |
| `?mood=cycle` | Steps through all eight looks |
| `?live=demo` | Sample Live Activities (`?live=0` turns them off) |
| `?note=test` | Two sample banners (`?note=hold` keeps them on screen) |
| `?idle=10` | Dims after 10 idle seconds (`?idle=0` never dims) |
| `?dock=0` | No folder buttons, and the Bookmarks tab comes back |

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

## Credits

- **Dashboard:** [Homepage](https://github.com/gethomepage/homepage) by the gethomepage team
- **Icons:** redrawn from [selfh.st icons](https://selfh.st/icons/) (used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), changed), [Simple Icons](https://simpleicons.org/) and the apps' own logos, with [Material Design Icons](https://pictogrammers.com/library/mdi/) and a [Lucide](https://lucide.dev/) wrench
- **Fonts:** Apple's San Francisco and [Inter](https://rsms.me/inter/)
- **Weather:** [OpenWeatherMap](https://openweathermap.org/)
- **Football:** ESPN's public scoreboard and [Fantasy Premier League](https://fantasy.premierleague.com/)

The configuration, styles and scripts are under the [MIT license](LICENSE), and the icons have [their own terms](icons/README.md#license). App logos and names belong to their owners. The gold lion is the Lion City Gaming logo.
