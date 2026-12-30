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

# <img src="../screenshots/chips/app-home-assistant.svg" width="40" height="48" align="absmiddle" alt=""> Home Assistant

The card shows six readings. `zone.home` is built in; make the other five as template sensor helpers with these names, or put your own names in `services.yaml`.

<table>
  <tr>
    <td width="2000"><strong>Lights On</strong><br><code>sensor.lights_on</code></td>
    <td width="2000"><strong>Aircons On</strong><br><code>sensor.aircons_on</code></td>
    <td width="2000"><strong>Fans On</strong><br><code>sensor.fans_on</code></td>
  </tr>
  <tr>
    <td width="2000"><strong>People Home</strong><br><code>zone.home</code></td>
    <td width="2000"><strong>Server Cost</strong><br><code>sensor.server_cost_monthly</code></td>
    <td width="2000"><strong>HA Updates</strong><br><code>sensor.ha_updates</code></td>
  </tr>
</table>

Lights On, Aircons On, Fans On and HA Updates each count what is on or waiting, one helper per line. Light groups count as lights too:

```jinja
{{ states.light | selectattr('state', 'eq', 'on') | list | count }}
{{ states.climate | rejectattr('state', 'in', ['off', 'unavailable', 'unknown']) | list | count }}
{{ states.fan | selectattr('state', 'eq', 'on') | list | count }}
{{ states.update | selectattr('state', 'eq', 'on') | list | count }}
```

Server Cost is the monthly cost of the servers' power. It needs a Statistics helper (`sensor.server_power_24h_average`, the mean of your power sensor over 24 hours) and your tariff in `input_number.electricity_tariff`:

```jinja
{%- set w = states('sensor.server_power_24h_average') | float(none) -%}
{%- set t = states('input_number.electricity_tariff') | float(none) -%}
{{ (w / 1000 * 24 * 30 * t) | round(2) if w is not none and t is not none else none }}
```

The background follows `weather.openweathermap`, read by a hidden widget on this card. Change it to your own weather entity. Without it, the background follows the weather in the menu bar.
