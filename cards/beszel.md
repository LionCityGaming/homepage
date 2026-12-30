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

# <img src="../screenshots/chips/app-beszel.svg" width="40" height="48" align="absmiddle" alt=""> Beszel & Trend Lines

Both come from [`extras/beszel-summary.py`](../extras/beszel-summary.py), a small service that logs in to Beszel with the widget's user. It serves the busiest system and the fullest disk at `/`, and 24 hours of CPU and memory at `/history`. Match the card names to your Beszel systems in `TREND_CARDS` in `custom.js`.

To run it, put the `extras` folder beside `compose.yaml` and add this under `services:`

```yaml
  beszel-summary:
    image: python:3.15-alpine
    command: ["python3", "-u", "/app/beszel-summary.py"]
    environment:
      BESZEL_URL: http://${HOMEPAGE_VAR_DOCKER_HOST}:8090
      BESZEL_USER: ${HOMEPAGE_VAR_BESZEL_USERNAME}
      BESZEL_PASSWORD: ${HOMEPAGE_VAR_BESZEL_PASSWORD}
    volumes:
      - ./extras:/app:ro
    restart: unless-stopped
```
