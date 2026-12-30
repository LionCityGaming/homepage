<p align="center">
  <a href="../SETUP.md#cards"><img src="../screenshots/buttons/all-cards.svg" width="134" height="40" align="middle" alt="All Cards"></a>
  <a href="unifi.md" title="UniFi & Two-Row Cards"><img src="../screenshots/chips/app-ubiquiti-unifi.svg" width="40" height="48" align="middle" alt="UniFi & Two-Row Cards"></a>
  <a href="home-assistant.md" title="Home Assistant"><img src="../screenshots/chips/app-home-assistant.svg" width="40" height="48" align="middle" alt="Home Assistant"></a>
  <a href="embedded-panels.md" title="Embedded Panels"><img src="../screenshots/chips/embed.svg" width="40" height="48" align="middle" alt="Embedded Panels"></a>
  <a href="gotify.md" title="Gotify"><img src="../screenshots/chips/app-gotify.svg" width="40" height="48" align="middle" alt="Gotify"></a>
  <a href="gatus.md" title="Gatus"><img src="../screenshots/chips/app-gatus.svg" width="40" height="48" align="middle" alt="Gatus"></a>
  <a href="beszel.md" title="Beszel & Trend Lines"><img src="../screenshots/chips/app-beszel.svg" width="40" height="48" align="middle" alt="Beszel & Trend Lines"></a>
  <a href="live-activities.md" title="Live Activities"><img src="../screenshots/chips/live.svg" width="40" height="48" align="middle" alt="Live Activities"></a>
  <a href="gameweek-results.md" title="Gameweek Results"><img src="../screenshots/chips/gameweek.svg" width="40" height="48" align="middle" alt="Gameweek Results"></a>
  <a href="folder-buttons.md" title="Folder Buttons"><img src="../screenshots/chips/folders.svg" width="40" height="48" align="middle" alt="Folder Buttons"></a>
  <a href="disks-currency.md" title="Disks & Currency"><img src="../screenshots/chips/disk.svg" width="40" height="48" align="middle" alt="Disks & Currency"></a>
</p>

# <img src="../screenshots/chips/live.svg" width="40" height="48" align="absmiddle" alt=""> Live Activities

Each box is a small block in `LIVE_SOURCES` in `custom.js`. They read through Homepage's own proxy, so no keys reach the browser.

<table>
  <tr>
    <td width="2000"><img align="left" src="../screenshots/chips/app-home-assistant.svg" width="40" height="96" alt=""><strong>Home Assistant</strong><br>Four hidden widgets on the card list what to watch: washer, doors, gate, blinds, sun, vacuum,<br>Spotify and calendars. Use your own entities, but keep the labels.<br>A widget returns four readings at most, and Spotify accounts are named <code>Spotify &lt;name&gt;</code>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="../screenshots/chips/app-komodo.svg" width="40" height="72" alt=""><strong>Komodo</strong><br>Two hidden widgets list every stack and container, so a box can say which one is down.<br>Keep <code>params: {limit: 0}</code>, or Komodo only answers with the first 50.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="../screenshots/chips/gameweek.svg" width="40" height="48" alt=""><strong>Football</strong><br>Set your team in <code>LIVE_TEAM</code>. Scores and club badges come from ESPN.</td>
  </tr>
</table>

What the Home Assistant boxes expect:

- **Doors and gate:** `on` means open or unlocked.
- **Washer:** `Not Run` hides the box, and any state with `Completed` in it shows Washer Done.
- **Blinds:** shown when they are open after sunset.
