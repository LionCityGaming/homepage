
<p align="center">
  <img src="logo.png" alt="Lion City Gaming" width="160">
</p>

<h1 align="center">Lion City Gaming</h1>
<p align="center">
  <strong>A Liquid Glass <a href="https://gethomepage.dev">Homepage</a> dashboard for a self-hosted homelab</strong><br>
  Clear glass cards in the style of macOS 26, a wallpaper that follows the time of day and the weather, live status boxes in the menu bar, bookmark folders as named buttons under the tabs, and Home Assistant and Glance panels that match it exactly.
</p>

<p align="center">
  <a href="https://github.com/gethomepage/homepage/releases"><img src="https://img.shields.io/github/v/release/gethomepage/homepage?style=flat-square&label=Homepage&color=0a84ff" alt="Homepage"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-MIT-30d158?style=flat-square" alt="License"></a>
  <a href="#tabs"><img src="https://img.shields.io/badge/Services-60+-ff9f0a?style=flat-square" alt="Services"></a>
  <a href="https://github.com/LionCityGaming/homepage/commits/main"><img src="https://img.shields.io/github/last-commit/LionCityGaming/homepage?style=flat-square&color=bf5af2" alt="Last Commit"></a>
</p>

![The Home tab](screenshots/home.png)

<p align="center">
  <a href="#features"><img src="screenshots/contents/features.svg" width="134" height="40" alt="Features"></a>
  <a href="#screenshots"><img src="screenshots/contents/screenshots.svg" width="134" height="40" alt="Screenshots"></a>
  <a href="#tabs"><img src="screenshots/contents/tabs.svg" width="134" height="40" alt="Tabs"></a>
  <a href="#on-phones"><img src="screenshots/contents/on-phones.svg" width="134" height="40" alt="Phones"></a>
  <a href="#address-options"><img src="screenshots/contents/address-options.svg" width="134" height="40" alt="Options"></a>
  <a href="#files"><img src="screenshots/contents/files.svg" width="134" height="40" alt="Files"></a>
  <a href="#setup"><img src="screenshots/contents/setup.svg" width="134" height="40" alt="Setup"></a>
  <a href="#configuration"><img src="screenshots/contents/configuration.svg" width="134" height="40" alt="Configuration"></a>
  <a href="#extras"><img src="screenshots/contents/extras.svg" width="134" height="40" alt="Extras"></a>
  <a href="#credits"><img src="screenshots/contents/credits.svg" width="134" height="40" alt="Credits"></a>
  <a href="#related"><img src="screenshots/contents/related.svg" width="134" height="40" alt="Related"></a>
  <a href="#license"><img src="screenshots/contents/license.svg" width="134" height="40" alt="License"></a>
</p>

## Features

### Liquid Glass

- **Clear glass cards.** Every card is a see-through panel with a light tint, a faint sheen from top to bottom, a bright rim of light along its top edge and a fine hairline, with no blur behind it, so the wallpaper and the weather show through. On standard-resolution screens the hairline is a full pixel, so every browser draws both sides evenly.
- **A glass lens for the open tab.** The tab bar is one glass capsule, and the open tab is a clear lens that glides to the tab you pick, its ends rounded to match.
- **A clear menu bar.** The top bar has no band of its own and lines up with the tab bar: the lion at the left (a link to any page you like, here a [network map that draws itself](https://github.com/LionCityGaming/homelab-map)), the disks beside it on glass boxes with their names underneath, then Live Activities and one glass box for the weather, date and time on the right.
- **Apple type and icons.** Apple's San Francisco font on Macs and iPhones (Inter everywhere else) with Apple's text levels, and one corner size for cards and a smaller one inside them.
- **One icon set.** Every app icon is drawn as an outline in its own brand colours, on a softly tinted chip in the macOS and iOS icon shape, so 105 different logos look like one family. [Browse or download them](icons/).
- **Matching panels.** The Home Assistant dashboards and the Glance feed shown inside Homepage use the same tint, sheen, rim, hairline and corners, so they read as part of the page (see [Extras](#extras)).
- **One standard look.** Three tiers, each defined once in the STANDARD block of `custom.css`: surfaces (cards, the menu bar's boxes, the tab bar, the folder buttons), rows inside cards, and floating panels (search, folders, banners).

### A living wallpaper

- **Time of day.** Colour fields for night, dawn, day and dusk, drifting very slowly.
- **Weather.** A soft sun when it is clear, drifting clouds, twinkling stars on clear nights, rain falling behind the cards when it rains and the odd flash in a thunderstorm. It follows the same forecast as the weather in the menu bar.

### Live information

- **Live Activities.** Two-line glass boxes in the menu bar, like the disks, that only appear while something is happening: a service or container down (named, with its state), a scheduled job late or failed (from Healthchecks), a door open, your football team's match (both club badges either side of the score, with the kick-off time, the minute, half-time or full-time underneath), a meeting in the next 30 minutes, a birthday or public holiday, the washer with its stage, the vacuum's progress, what is playing on Plex (and who is watching) or Spotify, and downloads. Red for problems, amber when something may need you and green for good news, each with a matching edge; a progress ring where there is one, and long lines glide.
- **Gameweek results.** A small Gameweek button on the Premier League table opens every match of the current gameweek by day: badges, scores or kick-off times, and the minute, HT or FT. Your team's match is highlighted and the list refreshes every minute while open. Clicking your team's Live Activity opens it too.
- **Notification banners.** A new Gotify message slides in at the top right like a macOS banner, on any tab. Priority 8 and up stays until you close it, lower priorities leave after a few seconds, and 0 to 3 stay quiet.
- **Trend lines.** The CPU and memory figures on the server cards carry a faint line of the last 24 hours, with the day's range on hover.
- **Disk meters.** Each disk in the menu bar has its own icon and colour, turning amber at 75% and red at 90%.
- **Idle dimming.** After 10 minutes without mouse or keyboard the page fades to black with a dim clock that drifts a little every minute, kind to OLED monitors. Any movement brings it back.

### Getting around

- **Bookmark folders as buttons.** Your bookmark groups sit right under the tabs as a full-width row of named buttons, each with its own symbol and colour, in line with the cards below. A click opens the whole group in a pane of extra-clear glass, so the page still shows behind it; Esc, a click elsewhere or a scroll closes it. The buttons read the groups straight from `services.yaml`. Desktop only.
- **Stats you can fold.** Click a section heading on the Applications tab to fold its figures away, or use the All Stats switch to fold or open every section at once. Folded sections are remembered in the browser.
- **Fits a laptop.** Below 1,800 px wide the Home Assistant panel and the news each take the full width, and the Applications sections show four cards per row instead of eight, so names and figures stay readable.
- **Glass search.** Start typing anywhere and the quick-launch search opens as a glass sheet over the page.
- **Quiet status dots.** Healthy services hide their green dot until you hover them, so the ones that need attention stand out.
- **Calm motion.** Cards grow a touch on hover and sink when clicked, the list cards and embedded panels keep still, and new tabs fade in once their content has settled, with fixed bar heights so nothing jumps. With your system set to reduce motion, cards still grow but without the spring.

## Screenshots

**LionCityGaming Homepage Tour** (3:14, a video with captions saying what each part shows): disk meters, Live Activities and trend lines, the glass lens gliding between tabs, every app at a glance, the icon set, status dots, the section folds, the bookmark folders, Home Assistant, exchange rates and news, glass search, the network map behind the lion, notification banners, the calendars, this gameweek's results, downloads and releases, every wallpaper look, idle dimming and the phone view. A sharper copy is at [screenshots/LionCityGaming-Homepage-Tour.mp4](screenshots/LionCityGaming-Homepage-Tour.mp4).



https://github.com/user-attachments/assets/1fdeeb92-1331-4f36-8eeb-dd32a0a64935



**Applications**, with figures, and with every section folded:

![The Applications tab](screenshots/applications.png)

![Every section folded](screenshots/applications-folded.png)

**Calendars:** family calendar and to-do list (blurred), Premier League fixtures and table, recently downloaded films and episodes, and upcoming releases:

![The Calendars tab](screenshots/calendars.png)

**This gameweek's matches**, opened from the Gameweek button on the table:

![The gameweek results](screenshots/gameweek.png)

**A clear night:** stars behind the glass (`?mood=clear&sky=night`):

![The Home tab on a clear night](screenshots/night.png)

**The menu bar** with sample Live Activities (`?live=demo`):

![The menu bar](screenshots/topbar.png)

**The bookmark folders**, with Tools open, and **notification banners** (`?note=test`):

![The folder buttons with the Tools folder open](screenshots/folders.png)

![Notification banners](screenshots/notifications.png)

**The icon set:** 105 app icons in one outline style, as SVG. [See the full table](icons/) or [download the zip](https://github.com/LionCityGaming/homepage/raw/main/icons/homepage-icons.zip).

![All the icons](screenshots/icons.png)

## Tabs

| Tab | What's on it |
|---|---|
| **Home** | Server cards (Proxmox, Proxmox Backup Server, Synology, Plex), a Home Assistant panel and a Glance news feed with exchange rates |
| **Applications** | Every self-hosted app, grouped: Infrastructure, Networking & Security, Media Acquisition, Media Tools, Personal & Productivity, Utilities |
| **Calendars** | Calendars, a to-do list, Premier League fixtures and table, recently downloaded films and episodes, and upcoming releases |
| **Bookmarks** | Everyday links in eight groups. Hidden while the folder buttons show, as they hold the same links; `?dock=0` brings the tab back |
| **Mobile** | A compact status view used automatically on phones (see [On phones](#on-phones)) |

## On phones

<img src="screenshots/mobile.png" alt="The phone view" width="320" align="right">

Phones get their own compact layout automatically, with no separate app or address:

- The three disks side by side at the top
- Proxmox, Synology and Proxmox Backup Server as three server cards, each with its two key numbers
- Every app as a small tile, three across, with its status dot always showing, so the page works as a quick health check. Tap the Apps heading to fold them away; the phone remembers it
- The background still follows the time of day and the weather
- Tabs, the folder buttons and Live Activities are left out: the Mobile tab is the whole page

<br clear="right">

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
| `screenshots/` | The pictures and the video tour in this README, taken with sample data and personal details blurred |

## Setup

1. Copy the files into your Homepage `config` folder.
2. Copy `.env.example` to `.env`, fill in what you use, and pass it to the Homepage container (`env_file: .env` in compose). Homepage swaps every `{{HOMEPAGE_VAR_...}}` in the YAML for the matching variable.
3. Delete the services you don't run from `services.yaml`, and their groups from the `layout` in `settings.yaml`.
4. Set your own location in the `openweathermap` widget in `widgets.yaml` and add a free [OpenWeatherMap](https://openweathermap.org/) API key as `HOMEPAGE_VAR_OPENWEATHERMAP_API_KEY`. No key? Swap it for Homepage's `openmeteo` widget, which needs none.
5. Copy `icons/` to the folder mounted at Homepage's `/app/public/images/icons`, then restart Homepage once, as it only serves files that existed when it started. A few pictures, such as the background under `/images/backgrounds/`, are not included: use your own.

## Configuration

**Cards with two rows of figures.** UniFi, Komodo, Gotify, Gatus and Beszel show a second row from a second widget on the same card. UniFi's comes from Home Assistant's UniFi Network integration through a long-lived token (`HOMEPAGE_VAR_HOME_ASSISTANT_TOKEN`; a non-admin user is enough, as the card only reads states). Rename the `sensor.<ssid>_clients` entities to your own Wi-Fi networks, and add `sensor.unifi_gear_online` as a Home Assistant template helper with your gateway, access points and switches:

```jinja
{% set gear = ['sensor.gateway_state', 'sensor.ap_living_room_state', 'sensor.switch_office_state'] %}
{{ gear | select('is_state', 'connected') | list | count }}/{{ gear | count }}
```

**Home Assistant card.** Two rows of three, all from template helpers, as the card only reads states: Lights On, Aircons On and Fans On, then People Home, Server Cost and HA Updates. Server Cost is the monthly cost of the servers' power: a Statistics helper (`sensor.server_power_24h_average`, the mean of your power sensor over 24 hours) and your tariff in `input_number.electricity_tariff`:

```jinja
{%- set w = states('sensor.server_power_24h_average') | float(none) -%}
{%- set t = states('input_number.electricity_tariff') | float(none) -%}
{{ (w / 1000 * 24 * 30 * t) | round(2) if w is not none and t is not none else none }}
```

`custom.js` shows it with two decimals (Home Assistant drops a trailing zero). HA Updates counts the updates waiting: `{{ states.update | selectattr('state', 'eq', 'on') | list | count }}`.

**Gotify.** The first row shows the newest message, and the second the app it came from and when it arrived. Messages only carry the app's id, so the `remap` list under the Gotify card turns ids into names; fill it with your own apps (the notification banners use the same names, from `NOTE_APPS` in `custom.js`). `custom.js` keeps the time current from the file that `extras/gotify-count.sh` writes.

**Gatus.** The second row shows whether each server is up. Homepage can only pick Gatus checks by their position in the list, which shifts whenever you add one, so `extras/gatus-servers.py` writes them to a small file by name instead. Change the names under the Gatus card to your own checks.

**Beszel and the trend lines.** The Beszel card's second row (the busiest system and the fullest disk) and the trend lines on the server cards both come from `extras/beszel-summary.py`, a tiny service that logs in to Beszel with the widget's user. It serves the summary at `/` and the last 24 hours of CPU and memory per machine at `/history`, read by a hidden widget on the Beszel card. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.

**Live Activities.** The boxes are a list of sources in `custom.js` (`LIVE_SOURCES`); each reads its data and returns boxes, so adding one is a small block. They read through Homepage's own proxy, so no keys reach the browser. Home Assistant returns at most four readings per widget, so the Home Assistant card carries four hidden extra widgets with the entities the capsules watch (washer, doors, gate, blinds, sun, vacuum, Spotify accounts named "Spotify <name>", calendars); rename them to yours. The Komodo card has two hidden widgets that ask Komodo's read API for every stack and container (`params: {limit: 0}`, as Komodo otherwise answers with one page of 50), so a box can say which one is down. The football team is `LIVE_TEAM` in `custom.js` (ESPN's abbreviation, name and competitions); scores and club badges come from ESPN's public scoreboard, using ESPN's versions of the badges made for dark backgrounds where a club has one.

**Gameweek results.** The button sits over the Premier League table card (the iframe with class `epl`), so keep that class or point `gwButton()` in `custom.js` at your own card. Fantasy Premier League says which gameweek is on and its match days; its API can't be read from a browser, so the Home Assistant card carries one more hidden widget (a `customapi` reading `https://fantasy.premierleague.com/api/event-status/`, index 7). ESPN's scoreboard for each of those days gives the scores, state and badges.

**The folder buttons.** They follow `STACKS` in `custom.js`: your bookmark group names from `services.yaml`, in the order you want them. `STACK_LOOK` holds each group's symbol and colour, so give every group in the list an entry there. However many you list share the width of the row equally.

**Disks and currency.** The disk names that get their own icon and colour are the `DISKS` list in `custom.js`; rename them to match your labels. `custom.js` also shows Singapore dollar amounts as `$` instead of `SGD` (the `currency()` step); change or remove it for your own currency.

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
- Icons: redrawn as outlines from [selfh.st icons](https://selfh.st/icons/), [Simple Icons](https://simpleicons.org/) and the apps' own logos, with [Material Design Icons](https://pictogrammers.com/library/mdi/) and a [Lucide](https://lucide.dev/) wrench. The logos and names belong to their owners
- The gold lion is the Lion City Gaming logo
- Weather: [OpenWeatherMap](https://openweathermap.org/)
- Scores and club badges: ESPN's public scoreboard
- Gameweeks: [Fantasy Premier League](https://fantasy.premierleague.com/)

## Related

- [homelab-map](https://github.com/LionCityGaming/homelab-map): a self-updating network map of your homelab, drawn from UniFi, Proxmox, Docker and Caddy

## License

MIT for the configuration, styles and scripts. Use it, change it, share it. The app logos in `icons/` remain their owners' trademarks.
