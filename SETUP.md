<p align="center">
  <a href="README.md"><img src="screenshots/banner-setup.webp" alt="Setup Guide: From a Plain Homepage to This One"></a>
</p>

<p align="center">
  <a href="#files"><img src="screenshots/buttons/files.svg" width="134" height="40" alt="Files"></a>
  <a href="#cards"><img src="screenshots/buttons/cards.svg" width="134" height="40" alt="Cards"></a>
  <a href="#extras"><img src="screenshots/buttons/extras.svg" width="134" height="40" alt="Extras"></a>
  <a href="FEATURES.md"><img src="screenshots/buttons/all-features.svg" width="134" height="40" alt="All Features"></a>
</p>

## Get It Running

You need [Docker](https://docs.docker.com/get-started/get-docker/). Everything is already in the right folder.

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-1-copy.svg" width="40" height="48" alt=""><strong>Download It</strong><br>Get the <a href="https://github.com/LionCityGaming/homepage/archive/refs/heads/main.zip">ZIP</a> and unpack it, or run <code>git clone --depth 1 https://github.com/LionCityGaming/homepage</code></td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-2-fill.svg" width="40" height="48" alt=""><strong>Set Your Address</strong><br>Copy <a href=".env.example"><code>.env.example</code></a> to <code>.env</code>, then fill in its first setting: <code>your-server-ip:3000</code></td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-3-start.svg" width="40" height="48" alt=""><strong>Start It</strong><br>In that folder, run <code>docker compose up -d</code>, then open <code>http://your-server-ip:3000</code></td>
  </tr>
</table>

The dashboard opens with sample cards. They stay empty until you fill in their details.

## Make It Yours

Do these in any order, one at a time.

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/services.svg" width="40" height="48" alt=""><strong>Your Apps</strong><br>Edit <a href="config/services.yaml"><code>config/services.yaml</code></a>. Copy more cards into it from <a href="all-cards.yaml"><code>all-cards.yaml</code></a>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/key.svg" width="40" height="48" alt=""><strong>Logins & Keys</strong><br>Fill them in <code>.env</code>, then run <code>docker compose up -d</code> again.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/menubar.svg" width="40" height="48" alt=""><strong>Name, Weather & Disks</strong><br>All in <a href="config/widgets.yaml"><code>config/widgets.yaml</code></a>. The browser tab's name is in <a href="config/settings.yaml"><code>config/settings.yaml</code></a>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/wallpaper.svg" width="40" height="48" alt=""><strong>Background Photo</strong><br>Save it as <code>images/backgrounds/&lt;image&gt;.jpg</code>, and set that name in <a href="config/settings.yaml"><code>config/settings.yaml</code></a>.</td>
  </tr>
</table>

Changes in `config` show when you reload the page. After adding pictures, run `docker compose restart`.

> [!NOTE]
> **Good to Know**
> - **Links:** they open `https://app.your-domain`, and status checks use `HOMEPAGE_VAR_DOCKER_HOST` with each app's port. Change any that differ from yours.
> - **Phones:** they show only the Servers and Apps groups, so add your apps there too.
> - **Names:** deleting cards is safe, but delete a group once it has none left. If you rename or reorder cards, update `custom.js` too: it finds them by group and name, and their hidden widgets by position.
> - **Already running Homepage?** Back up your `config` folder, copy this one over it, and add the `env_file` line and the two picture lines from [`compose.yaml`](compose.yaml) to your own compose file.

## Files

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/compose.svg" width="40" height="48" alt=""><a href="compose.yaml"><strong><code>compose.yaml</code></strong></a><br>Starts Homepage</td>
    <td width="2000"><img align="left" src="screenshots/chips/key.svg" width="40" height="48" alt=""><a href=".env.example"><strong><code>.env.example</code></strong></a><br>Your address, logins and keys</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/services.svg" width="40" height="48" alt=""><a href="config/services.yaml"><strong><code>config/services.yaml</code></strong></a><br>Your cards and links</td>
    <td width="2000"><img align="left" src="screenshots/chips/folders.svg" width="40" height="48" alt=""><a href="all-cards.yaml"><strong><code>all-cards.yaml</code></strong></a><br>Every card, to copy from</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/menubar.svg" width="40" height="48" alt=""><a href="config/widgets.yaml"><strong><code>config/widgets.yaml</code></strong></a><br>The menu bar: name, weather, disks</td>
    <td width="2000"><img align="left" src="screenshots/chips/layout.svg" width="40" height="48" alt=""><a href="config/settings.yaml"><strong><code>config/settings.yaml</code></strong></a><br>Layout, tabs and theme</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/glass.svg" width="40" height="48" alt=""><a href="config/custom.css"><strong><code>config/custom.css</code></strong></a><br>The whole look</td>
    <td width="2000"><img align="left" src="screenshots/chips/code.svg" width="40" height="48" alt=""><a href="config/custom.js"><strong><code>config/custom.js</code></strong></a><br>All the movement, and the phone layout</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/bookmark.svg" width="40" height="48" alt=""><a href="config/bookmarks.yaml"><strong><code>config/bookmarks.yaml</code></strong></a><br>Empty on purpose, keep it</td>
    <td width="2000"><img align="left" src="screenshots/chips/wallpaper.svg" width="40" height="48" alt=""><a href="images/backgrounds"><strong><code>images/backgrounds/</code></strong></a><br>Your background photo goes here</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/icons.svg" width="40" height="48" alt=""><a href="icons/"><strong><code>icons/</code></strong></a><br>The icon set, also as a zip</td>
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
