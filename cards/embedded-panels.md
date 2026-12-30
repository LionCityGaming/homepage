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

# <img src="../screenshots/chips/embed.svg" width="40" height="48" align="absmiddle" alt=""> Embedded Panels

Six cards show another page inside Homepage: five Home Assistant dashboards and [Glance](https://github.com/glanceapp/glance) for the news. Build your own pages, copy the cards you want from the full [`services.yaml`](../services.yaml), and put each page's full address in `.env`.

<table>
  <tr>
    <td width="2000"><img align="left" src="../screenshots/chips/app-home-assistant.svg" width="40" height="48" alt=""><strong>Home Assistant</strong><br><code>HOMEPAGE_VAR_HOME_ASSISTANT_WIDGET_URL</code></td>
    <td width="2000"><img align="left" src="../screenshots/chips/app-glance.svg" width="40" height="48" alt=""><strong>News</strong><br><code>HOMEPAGE_VAR_GLANCE_WIDGET_URL</code></td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="../screenshots/chips/layout.svg" width="40" height="48" alt=""><strong>Calendars</strong><br><code>HOMEPAGE_VAR_CALENDAR_WIDGET_URL</code></td>
    <td width="2000"><img align="left" src="../screenshots/chips/fold.svg" width="40" height="48" alt=""><strong>To Do</strong><br><code>HOMEPAGE_VAR_TODO_WIDGET_URL</code></td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="../screenshots/chips/gameweek.svg" width="40" height="48" alt=""><strong>Fixtures</strong><br><code>HOMEPAGE_VAR_EPL_CALENDAR_WIDGET_URL</code></td>
    <td width="2000"><img align="left" src="../screenshots/chips/trends.svg" width="40" height="48" alt=""><strong>League Table</strong><br><code>HOMEPAGE_VAR_EPL_STANDINGS_WIDGET_URL</code></td>
  </tr>
</table>

- **Home Assistant blocks this by default.** Turn off **Send X-Frame-Options** under Settings > System > Network. Saving restarts Home Assistant, and you then have five minutes to confirm the change. With it off, other sites can show your Home Assistant in a frame too.
- **Match `https`:** if you open Homepage with `https`, the panels need it too, or the browser blocks them.
- **Match the look:** the glass styles for both are in [Extras](../SETUP.md#extras).
