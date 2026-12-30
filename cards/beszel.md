<p align="center">
  <a href="../SETUP.md#cards"><img src="../screenshots/buttons/all-cards.svg" width="134" height="40" align="middle" alt="All Cards"></a>
  <a href="unifi.md" title="UniFi & Two-Row Cards"><img src="../screenshots/chips/app-ubiquiti-unifi.svg" width="40" height="48" align="middle" alt="UniFi & Two-Row Cards"></a>
  <a href="home-assistant.md" title="Home Assistant"><img src="../screenshots/chips/app-home-assistant.svg" width="40" height="48" align="middle" alt="Home Assistant"></a>
  <a href="gotify.md" title="Gotify"><img src="../screenshots/chips/app-gotify.svg" width="40" height="48" align="middle" alt="Gotify"></a>
  <a href="gatus.md" title="Gatus"><img src="../screenshots/chips/app-gatus.svg" width="40" height="48" align="middle" alt="Gatus"></a>
  <a href="beszel.md" title="Beszel & Trend Lines"><img src="../screenshots/chips/app-beszel.svg" width="40" height="48" align="middle" alt="Beszel & Trend Lines"></a>
  <a href="live-activities.md" title="Live Activities"><img src="../screenshots/chips/live.svg" width="40" height="48" align="middle" alt="Live Activities"></a>
  <a href="gameweek-results.md" title="Gameweek Results"><img src="../screenshots/chips/gameweek.svg" width="40" height="48" align="middle" alt="Gameweek Results"></a>
  <a href="folders-disks-currency.md" title="Folder Buttons, Disks & Currency"><img src="../screenshots/chips/folders.svg" width="40" height="48" align="middle" alt="Folder Buttons, Disks & Currency"></a>
</p>

# <img src="../screenshots/chips/app-beszel.svg" width="40" height="48" align="absmiddle" alt=""> Beszel & Trend Lines

Both come from [`extras/beszel-summary.py`](../extras/beszel-summary.py), a small service that logs in to Beszel with the widget's user. It serves the busiest system and the fullest disk at `/`, and 24 hours of CPU and memory at `/history`. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.
