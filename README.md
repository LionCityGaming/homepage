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
  <a href="#screenshots"><img src="https://img.shields.io/badge/Services-60+-ff9f0a?style=flat-square" alt="Services"></a>
  <a href="https://github.com/LionCityGaming/homepage/commits/main"><img src="https://img.shields.io/github/last-commit/LionCityGaming/homepage?style=flat-square&color=bf5af2" alt="Last Commit"></a>
</p>

![The Home tab](screenshots/home.png)

<p align="center">
  <a href="#features"><img src="screenshots/contents/features.svg" width="134" height="40" alt="Features"></a>
  <a href="#screenshots"><img src="screenshots/contents/screenshots.svg" width="134" height="40" alt="Screenshots"></a>
  <a href="#setup"><img src="screenshots/contents/setup.svg" width="134" height="40" alt="Setup"></a>
  <a href="CONFIGURATION.md"><img src="screenshots/contents/configuration.svg" width="134" height="40" alt="Configuration"></a>
  <a href="CONFIGURATION.md#extras"><img src="screenshots/contents/extras.svg" width="134" height="40" alt="Extras"></a>
  <a href="#credits"><img src="screenshots/contents/credits.svg" width="134" height="40" alt="Credits"></a>
</p>

## Features

- **Liquid Glass.** See-through cards with a bright top edge, a clear lens that glides to the open tab, and a menu bar with no band of its own.
- **A living wallpaper.** Colours for night, dawn, day and dusk, with sun, clouds, rain, storms and stars that follow the forecast.
- **Live Activities.** Boxes in the menu bar that only appear while something is happening: a service down, a door open, your team's match, the next meeting, the washer, Plex, Spotify or a download.
- **Bookmark folders as buttons.** Your bookmark groups sit under the tabs as named buttons, each opening in clear glass.
- **One icon set.** 105 app icons drawn as outlines in their own brand colours. [Browse or download them](icons/).
- **Matching panels.** Home Assistant and Glance shown inside the page wear the same glass, using the styles in [Extras](CONFIGURATION.md#extras).
- **Notification banners.** New Gotify messages slide in like macOS banners, and urgent ones stay until closed.
- **Gameweek results.** Every Premier League match of the week, live, from a button on the table.
- **Trend lines and disk meters.** The last 24 hours on the server cards, and disks that turn amber at 75% and red at 90%.
- **Sections that fold.** Click a heading to hide its figures, or one switch for all of them.
- **Glass search.** Start typing anywhere to open it.
- **Quiet by default.** Healthy apps hide their green dot until you hover, and the page fades to a dim clock when left alone.
- **A map behind the lion.** The logo links to any page you like, here a [network map that draws itself](https://github.com/LionCityGaming/homelab-map).
- **Laptops and phones.** Fewer cards per row on smaller screens, and phones get a layout of their own.

## Screenshots

**LionCityGaming Homepage Tour** (3:14, with captions; [sharper copy](screenshots/LionCityGaming-Homepage-Tour.mp4))

https://github.com/user-attachments/assets/1fdeeb92-1331-4f36-8eeb-dd32a0a64935

**Applications**, with figures and with every section folded:

![The Applications tab](screenshots/applications.png)

![Every section folded](screenshots/applications-folded.png)

**Calendars**, with the private ones blurred:

![The Calendars tab](screenshots/calendars.png)

**This gameweek's matches:**

![The gameweek results](screenshots/gameweek.png)

**A clear night:**

![The Home tab on a clear night](screenshots/night.png)

**The menu bar** with sample Live Activities:

![The menu bar](screenshots/topbar.png)

**A bookmark folder** and **notification banners:**

![The folder buttons with the Tools folder open](screenshots/folders.png)

![Notification banners](screenshots/notifications.png)

**On phones:** the disks and servers up top, then every app as a tile with its status dot.

<img src="screenshots/mobile.png" alt="The phone view" width="320">

**The icon set:** [see the full table](icons/) or [download the zip](https://github.com/LionCityGaming/homepage/raw/main/icons/homepage-icons.zip).

![All the icons](screenshots/icons.png)

## Setup

1. Copy the files into your Homepage `config` folder.
2. Copy `.env.example` to `.env`, fill in what you use, and pass it to the Homepage container (`env_file: .env` in compose). Homepage swaps every `{{HOMEPAGE_VAR_...}}` in the YAML for the matching variable.
3. Delete the services you don't run from `services.yaml`, and their groups from the `layout` in `settings.yaml`.
4. Set your own location in the `openweathermap` widget in `widgets.yaml` and add a free [OpenWeatherMap](https://openweathermap.org/) API key as `HOMEPAGE_VAR_OPENWEATHERMAP_API_KEY`. No key? Swap it for Homepage's `openmeteo` widget, which needs none.
5. Copy `icons/` to the folder mounted at Homepage's `/app/public/images/icons`, then restart Homepage once, as it only serves files that existed when it started. A few pictures, such as the background under `/images/backgrounds/`, are not included: use your own.

[CONFIGURATION.md](CONFIGURATION.md) covers the rest: the cards that need a helper, Live Activities, your football team, the folder buttons, the address options for trying out each look, what each file does, and the matching styles for Home Assistant and Glance.

## Credits

- [Homepage](https://github.com/gethomepage/homepage) by the gethomepage team
- Fonts: Apple's San Francisco (the system font on Apple devices) and [Inter](https://rsms.me/inter/) from Google Fonts everywhere else
- Icons: redrawn as outlines from [selfh.st icons](https://selfh.st/icons/), [Simple Icons](https://simpleicons.org/) and the apps' own logos, with [Material Design Icons](https://pictogrammers.com/library/mdi/) and a [Lucide](https://lucide.dev/) wrench. The logos and names belong to their owners
- The gold lion is the Lion City Gaming logo
- Weather: [OpenWeatherMap](https://openweathermap.org/)
- Scores and club badges: ESPN's public scoreboard
- Gameweeks: [Fantasy Premier League](https://fantasy.premierleague.com/)

## License

MIT for the configuration, styles and scripts. Use it, change it, share it. The app logos in `icons/` remain their owners' trademarks.
