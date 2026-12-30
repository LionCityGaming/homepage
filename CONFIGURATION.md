# Configuration

The details behind the [dashboard](README.md): every feature, the full setup, what each file does, the cards that need a helper, and the options.

- [Everything it does](#everything-it-does)
- [Setup in detail](#setup-in-detail)
- [Files](#files)
- [Tabs](#tabs)
- [Cards and features](#cards-and-features)
- [Address options](#address-options)
- [On phones](#on-phones)
- [Extras](#extras)
- [Credits](#credits)

## Everything it does

- **Liquid Glass.** See-through cards with a bright top edge, a clear lens that glides to the open tab, and a menu bar with no band of its own.
- **A living wallpaper.** Colours for night, dawn, day and dusk, with sun, clouds, rain, storms and stars that follow the forecast.
- **Live Activities.** Boxes in the menu bar that only appear while something is happening: a service down, a door open, your team's match, the next meeting, the washer, Plex, Spotify or a download.
- **Bookmark folders as buttons.** Your bookmark groups sit under the tabs as named buttons, each opening in clear glass.
- **One icon set.** 105 app icons drawn as outlines in their own brand colours. [Browse or download them](icons/).
- **Matching panels.** Home Assistant and Glance shown inside the page wear the same glass, using the styles in [Extras](#extras).
- **Notification banners.** New Gotify messages slide in like macOS banners, and urgent ones stay until closed.
- **Gameweek results.** Every Premier League match of the week, live, from a button on the table.
- **Trend lines and disk meters.** The last 24 hours on the server cards, and disks that turn amber at 75% and red at 90%.
- **Sections that fold.** Click a heading to hide its figures, or one switch for all of them.
- **Glass search.** Start typing anywhere to open it.
- **Quiet by default.** Healthy apps hide their green dot until you hover, and the page fades to a dim clock when left alone.
- **A map behind the lion.** The logo links to any page you like, here a [network map that draws itself](https://github.com/LionCityGaming/homelab-map).
- **Laptops and phones.** Fewer cards per row on smaller screens, and phones get a layout of their own.

## Setup in detail

1. Copy the `.yaml`, `.css` and `.js` files into your Homepage `config` folder.
2. Copy `.env.example` to `.env`, fill in what you use, and pass it to the Homepage container (`env_file: .env` in compose). Homepage swaps every `{{HOMEPAGE_VAR_...}}` in the YAML for the matching variable.
3. Delete the services you don't run from `services.yaml`, and their groups from the `layout` in `settings.yaml`.
4. Set your own location in the `openweathermap` widget in `widgets.yaml` and add a free [OpenWeatherMap](https://openweathermap.org/) API key as `HOMEPAGE_VAR_OPENWEATHERMAP_API_KEY`. No key? Swap it for Homepage's `openmeteo` widget, which needs none.
5. Mount a folder at `/app/public/images` in the Homepage container (for example `./images:/app/public/images`) and copy the whole `icons` folder into it, so the icons end up in `images/icons/colour`. Then run `docker compose up -d`. If you add pictures later, restart Homepage once, as it only serves files that existed when it started. A few pictures, such as the background under `/images/backgrounds/`, are not included: use your own.

## Files

| File | What it does |
|---|---|
| `settings.yaml` | Layout, tabs and theme settings |
| `services.yaml` | Every service and its widgets |
| `widgets.yaml` | The menu bar: lion, title, weather, date, time and disks |
| `custom.css` | The whole look, grouped by part of the page, with the Liquid Glass layer at the end and each part's phone rules beside it |
| `custom.js` | The Live Activities, idle dimming, the folder buttons, notification banners, the gliding tab lens, trend lines, weather moods, disk colours, the phone layout and small tidy-ups (tidier dates, one row per show in Media Releases, numbers that fit their cards) |
| `.env.example` | Every variable the config uses, with no values |
| `icons/` | The outline icon set in colour (also as a zip, with a table of every icon), the lion and the app icons for phones |
| `extras/` | Matching styles for Home Assistant and Glance, and small helpers for the Gotify, Gatus and Beszel cards |
| `screenshots/` | The pictures and the video tour in the README |

## Tabs

| Tab | What's on it |
|---|---|
| **Home** | Server cards (Proxmox, Proxmox Backup Server, Synology, Plex), a Home Assistant panel and a Glance news feed with exchange rates |
| **Applications** | Every self-hosted app, grouped: Infrastructure, Networking & Security, Media Acquisition, Media Tools, Personal & Productivity, Utilities |
| **Calendars** | Calendars, a to-do list, Premier League fixtures and table, recently downloaded films and episodes, and upcoming releases |
| **Bookmarks** | Everyday links in eight groups. Hidden while the folder buttons show, as they hold the same links; `?dock=0` brings the tab back |
| **Mobile** | A compact status view used automatically on phones (see [On phones](#on-phones)) |

## Cards and features

### Cards with two rows of figures

UniFi, Komodo, Gotify, Gatus and Beszel show a second row from a second widget on the same card. UniFi's comes from Home Assistant's UniFi Network integration through a long-lived token (`HOMEPAGE_VAR_HOME_ASSISTANT_TOKEN`; a non-admin user is enough, as the card only reads states). Rename the `sensor.<ssid>_clients` entities to your own Wi-Fi networks, and add `sensor.unifi_gear_online` as a Home Assistant template helper with your gateway, access points and switches:

```jinja
{% set gear = ['sensor.gateway_state', 'sensor.ap_living_room_state', 'sensor.switch_office_state'] %}
{{ gear | select('is_state', 'connected') | list | count }}/{{ gear | count }}
```

### Home Assistant card

Two rows of three, all from template helpers, as the card only reads states: Lights On, Aircons On and Fans On, then People Home, Server Cost and HA Updates. Server Cost is the monthly cost of the servers' power: a Statistics helper (`sensor.server_power_24h_average`, the mean of your power sensor over 24 hours) and your tariff in `input_number.electricity_tariff`:

```jinja
{%- set w = states('sensor.server_power_24h_average') | float(none) -%}
{%- set t = states('input_number.electricity_tariff') | float(none) -%}
{{ (w / 1000 * 24 * 30 * t) | round(2) if w is not none and t is not none else none }}
```

`custom.js` shows it with two decimals (Home Assistant drops a trailing zero). HA Updates counts the updates waiting: `{{ states.update | selectattr('state', 'eq', 'on') | list | count }}`.

### Gotify

The first row shows the newest message, and the second the app it came from and when it arrived. Messages only carry the app's id, so the `remap` list under the Gotify card turns ids into names; fill it with your own apps (the notification banners use the same names, from `NOTE_APPS` in `custom.js`). `custom.js` keeps the time current from the file that `extras/gotify-count.sh` writes.

### Gatus

The second row shows whether each server is up. Homepage can only pick Gatus checks by their position in the list, which shifts whenever you add one, so `extras/gatus-servers.py` writes them to a small file by name instead. Change the names under the Gatus card to your own checks.

### Beszel and the trend lines

The Beszel card's second row (the busiest system and the fullest disk) and the trend lines on the server cards both come from `extras/beszel-summary.py`, a tiny service that logs in to Beszel with the widget's user. It serves the summary at `/` and the last 24 hours of CPU and memory per machine at `/history`, read by a hidden widget on the Beszel card. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.

### Live Activities

The boxes are a list of sources in `custom.js` (`LIVE_SOURCES`); each reads its data and returns boxes, so adding one is a small block. They read through Homepage's own proxy, so no keys reach the browser. Home Assistant returns at most four readings per widget, so the Home Assistant card carries four hidden extra widgets with the entities the capsules watch (washer, doors, gate, blinds, sun, vacuum, Spotify accounts named "Spotify <name>", calendars); rename them to yours. The Komodo card has two hidden widgets that ask Komodo's read API for every stack and container (`params: {limit: 0}`, as Komodo otherwise answers with one page of 50), so a box can say which one is down. The football team is `LIVE_TEAM` in `custom.js` (ESPN's abbreviation, name and competitions); scores and club badges come from ESPN's public scoreboard, using ESPN's versions of the badges made for dark backgrounds where a club has one.

### Gameweek results

The button sits over the Premier League table card (the iframe with class `epl`), so keep that class or point `gwButton()` in `custom.js` at your own card. Fantasy Premier League says which gameweek is on and its match days; its API can't be read from a browser, so the Home Assistant card carries one more hidden widget (a `customapi` reading `https://fantasy.premierleague.com/api/event-status/`, index 7). ESPN's scoreboard for each of those days gives the scores, state and badges.

### The folder buttons

They follow `STACKS` in `custom.js`: your bookmark group names from `services.yaml`, in the order you want them. `STACK_LOOK` holds each group's symbol and colour, so give every group in the list an entry there. However many you list share the width of the row equally.

### Disks and currency

The disk names that get their own icon and colour are the `DISKS` list in `custom.js`; rename them to match your labels. `custom.js` also shows Singapore dollar amounts as `$` instead of `SGD` (the `currency()` step); change or remove it for your own currency.

## Address options

Add these to the Homepage address to preview or switch things. They combine with `&`, for example `?mood=rain&sky=night`.

| Option | What it does |
|---|---|
| `?mood=clear` `partly` `cloudy` `rain` `storm` | Shows that weather mood now |
| `&sky=day` `night` `dawn` `dusk` | With `mood`: the time of day to show it at |
| `?mood=cycle` | Steps through all eight looks, one every 12 seconds, with a caption |
| `?live=demo` | Sample Live Activities |
| `?live=0` | Live Activities off |
| `?note=test` | Two sample notification banners (`?note=hold` keeps both on screen) |
| `?idle=10` | Idle dimming after 10 seconds, to try it (`?idle=0` turns it off) |
| `?dock=0` | No folder buttons, and the Bookmarks tab comes back |

## On phones

Phones get their own compact layout automatically, with no separate app or address:

- The three disks side by side at the top
- Proxmox, Synology and Proxmox Backup Server as three server cards, each with its two key numbers
- Every app as a small tile, three across, with its status dot always showing, so the page works as a quick health check. Tap the Apps heading to fold them away; the phone remembers it
- The background still follows the time of day and the weather
- Tabs, the folder buttons and Live Activities are left out: the Mobile tab is the whole page

## Extras

| File | What it does |
|---|---|
| `extras/home-assistant-glass-embed.js` | Gives Home Assistant dashboards shown inside Homepage the same Liquid Glass look: see-through page, matching tint, sheen, rim and hairline, the same font, no hover effects, and button names too long for their tile glide like Homepage's instead of being cut off. It only applies inside an iframe, so Home Assistant itself looks unchanged. Set `EMBEDS` at the top to your dashboards and add it as a dashboard resource (instructions in the file) |
| `extras/home-assistant-touch-spring.js` | An iOS-style press and bounce for tiles on phone and wall-tablet dashboards, without Android's square tap highlight. Set `PAGES` at the top to your dashboards |
| `extras/glance-glass.css` | The same look for [Glance](https://github.com/glanceapp/glance): add it to the end of your Glance custom CSS |
| `extras/beszel-summary.py` | Serves the Beszel card's second row and the trend-line history. Run it next to Beszel with `BESZEL_USER` and `BESZEL_PASSWORD` set, on the same Docker network as Homepage |
| `extras/gotify-count.sh` | Writes when Gotify's newest message arrived, plus its real counts (instructions in the file) |
| `extras/gatus-servers.py` | Writes each Gatus check's state by name for the Gatus card (instructions in the file) |

## Credits

- [Homepage](https://github.com/gethomepage/homepage) by the gethomepage team
- Fonts: Apple's San Francisco (the system font on Apple devices) and [Inter](https://rsms.me/inter/) from Google Fonts everywhere else
- Icons: redrawn as outlines from [selfh.st icons](https://selfh.st/icons/) (used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), changed), [Simple Icons](https://simpleicons.org/) and the apps' own logos, with [Material Design Icons](https://pictogrammers.com/library/mdi/) and a [Lucide](https://lucide.dev/) wrench. The logos and names belong to their owners
- The gold lion is the Lion City Gaming logo
- Weather: [OpenWeatherMap](https://openweathermap.org/)
- Scores and club badges: ESPN's public scoreboard
- Gameweeks: [Fantasy Premier League](https://fantasy.premierleague.com/)

[MIT](LICENSE) for the configuration, styles and scripts. Use it, change it, share it. The [icons](icons/README.md#license) have their own terms, and the app logos remain their owners' trademarks.
