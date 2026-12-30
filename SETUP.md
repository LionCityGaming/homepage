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
    <td width="2000"><img align="left" src="screenshots/chips/step-1-copy.svg" width="40" height="48" alt=""><strong>Download the Files</strong><br>Get the <a href="https://github.com/LionCityGaming/homepage/archive/refs/heads/main.zip">ZIP</a>, or run <code>git clone https://github.com/LionCityGaming/homepage.git</code>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-2-icons.svg" width="40" height="48" alt=""><strong>Arrange the Folders</strong><br>Run the commands under <a href="#folders">Folders</a>, or move the files by hand to match the list there.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-3-add.svg" width="40" height="48" alt=""><strong>Add What You Run</strong><br>Edit <code>config/services.yaml</code>. Copy more cards into it from the full <a href="services.yaml"><code>services.yaml</code></a>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-4-fill.svg" width="40" height="48" alt=""><strong>Fill In Your Details</strong><br>Fill in <code>.env</code> for the cards you use. Only <code>HOMEPAGE_ALLOWED_HOSTS</code> is required.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-5-set.svg" width="40" height="48" alt=""><strong>Set Your Name, Location & Disks</strong><br>In <a href="widgets.yaml"><code>widgets.yaml</code></a> and <a href="settings.yaml"><code>settings.yaml</code></a>. Then mount the disks in <a href="compose.yaml"><code>compose.yaml</code></a>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-6-start.svg" width="40" height="48" alt=""><strong>Start It</strong><br>Run <code>docker compose up -d</code>, then open <code>http://your-server:3000</code>.</td>
  </tr>
</table>

## Folders

Run these inside the downloaded folder:

```sh
mkdir -p config images
cp settings.yaml widgets.yaml bookmarks.yaml custom.css custom.js config/
cp services-starter.yaml config/services.yaml
cp -r icons images/
cp .env.example .env
```

Homepage then uses these. Edit the copies in `config`, not the originals:

```text
homepage/
├── compose.yaml
├── .env
├── config/
│   ├── settings.yaml
│   ├── services.yaml
│   ├── widgets.yaml
│   ├── bookmarks.yaml
│   ├── custom.css
│   └── custom.js
└── images/
    └── icons/
```

> [!NOTE]
> **Good to Know**
> - **Weather:** it needs a free [OpenWeatherMap](https://openweathermap.org/) key in `HOMEPAGE_VAR_OPENWEATHERMAP_API_KEY`. To do without one, swap the widget for Homepage's `openmeteo`.
> - **Links:** they open `https://app.your-domain`, and status checks use `HOMEPAGE_VAR_DOCKER_HOST` with each app's port. Change any that differ from yours in `services.yaml`.
> - **Phones:** they show only the Servers and Apps groups, so add your apps there too.
> - **Names:** deleting cards is safe, but delete a group once it has none left. If you rename or reorder them, update `custom.js` too: it finds cards by group and name, and their hidden widgets by position.
> - **Background:** no photo is included. Put your own at `images/backgrounds/<image>.jpg`, and set that name under `background` in `settings.yaml`. Restart Homepage after adding any picture.
> - **Already running Homepage?** Add the `env_file` and `images` lines from [`compose.yaml`](compose.yaml) to your own compose file.

## Files

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/compose.svg" width="40" height="48" alt=""><a href="compose.yaml"><strong><code>compose.yaml</code></strong></a><br>Starts Homepage</td>
    <td width="2000"><img align="left" src="screenshots/chips/services.svg" width="40" height="48" alt=""><a href="services-starter.yaml"><strong><code>services-starter.yaml</code></strong></a><br>A few cards to start with</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/layout.svg" width="40" height="48" alt=""><a href="settings.yaml"><strong><code>settings.yaml</code></strong></a><br>Layout, tabs and theme</td>
    <td width="2000"><img align="left" src="screenshots/chips/services.svg" width="40" height="48" alt=""><a href="services.yaml"><strong><code>services.yaml</code></strong></a><br>Every card, to copy from</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/menubar.svg" width="40" height="48" alt=""><a href="widgets.yaml"><strong><code>widgets.yaml</code></strong></a><br>The menu bar: weather, date, time, disks</td>
    <td width="2000"><img align="left" src="screenshots/chips/glass.svg" width="40" height="48" alt=""><a href="custom.css"><strong><code>custom.css</code></strong></a><br>The whole look</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/code.svg" width="40" height="48" alt=""><a href="custom.js"><strong><code>custom.js</code></strong></a><br>All the movement, and the phone layout</td>
    <td width="2000"><img align="left" src="screenshots/chips/key.svg" width="40" height="48" alt=""><a href=".env.example"><strong><code>.env.example</code></strong></a><br>Every variable, with no values</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/icons.svg" width="40" height="48" alt=""><strong><a href="icons/"><code>icons/</code></a></strong><br>The icon set, also as a zip</td>
    <td width="2000"><img align="left" src="screenshots/chips/puzzle.svg" width="40" height="48" alt=""><a href="extras/"><strong><code>extras/</code></strong></a><br>Helpers and matching styles</td>
  </tr>
</table>

## Cards

These cards need something extra. Click the ones you use.

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/app-ubiquiti-unifi.svg" width="40" height="48" alt=""><a href="cards/unifi.md"><strong>UniFi & Two-Row Cards</strong></a><br>A second row from Home Assistant</td>
    <td width="2000"><img align="left" src="screenshots/chips/app-home-assistant.svg" width="40" height="48" alt=""><a href="cards/home-assistant.md"><strong>Home Assistant</strong></a><br>Six figures from template helpers</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/embed.svg" width="40" height="48" alt=""><a href="cards/embedded-panels.md"><strong>Embedded Panels</strong></a><br>Other pages shown inside Homepage</td>
    <td width="2000"><img align="left" src="screenshots/chips/app-gotify.svg" width="40" height="48" alt=""><a href="cards/gotify.md"><strong>Gotify</strong></a><br>The newest message, app and time</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/app-gatus.svg" width="40" height="48" alt=""><a href="cards/gatus.md"><strong>Gatus</strong></a><br>Each server's state, by name</td>
    <td width="2000"><img align="left" src="screenshots/chips/app-beszel.svg" width="40" height="48" alt=""><a href="cards/beszel.md"><strong>Beszel & Trend Lines</strong></a><br>Busiest system, and 24-hour graphs</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/live.svg" width="40" height="48" alt=""><a href="cards/live-activities.md"><strong>Live Activities</strong></a><br>The boxes in the menu bar</td>
    <td width="2000"><img align="left" src="screenshots/chips/gameweek.svg" width="40" height="48" alt=""><a href="cards/gameweek-results.md"><strong>Gameweek Results</strong></a><br>Scores over the league table</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/folders.svg" width="40" height="48" alt=""><a href="cards/folder-buttons.md"><strong>Folder Buttons</strong></a><br>Your bookmarks, under the tabs</td>
    <td width="2000"><img align="left" src="screenshots/chips/disk.svg" width="40" height="48" alt=""><a href="cards/disks-currency.md"><strong>Disks & Currency</strong></a><br>Your disk names and money</td>
  </tr>
</table>

## Extras

Click a name to open its file. Each one starts with its own instructions.

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/app-home-assistant.svg" width="40" height="48" alt=""><a href="extras/home-assistant-glass-embed.js"><strong>Glass for Home Assistant</strong></a><br>Only for dashboards inside Homepage</td>
    <td width="2000"><img align="left" src="screenshots/chips/touch.svg" width="40" height="48" alt=""><a href="extras/home-assistant-touch-spring.js"><strong>Touch Bounce</strong></a><br>iOS-style press for Home Assistant tiles</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/app-glance.svg" width="40" height="48" alt=""><a href="extras/glance-glass.css"><strong>Glass for Glance</strong></a><br>The same look for <a href="https://github.com/glanceapp/glance">Glance</a></td>
    <td width="2000"><img align="left" src="screenshots/chips/app-beszel.svg" width="40" height="48" alt=""><a href="extras/beszel-summary.py"><strong>Beszel Summary</strong></a><br>The second row and the trend lines</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/app-gotify.svg" width="40" height="48" alt=""><a href="extras/gotify-count.sh"><strong>Gotify Counts</strong></a><br>Message counts, and when the last came</td>
    <td width="2000"><img align="left" src="screenshots/chips/app-gatus.svg" width="40" height="48" alt=""><a href="extras/gatus-servers.py"><strong>Gatus Servers</strong></a><br>Each check's state, by name</td>
  </tr>
</table>
