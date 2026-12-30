<p align="center">
  <a href="README.md"><img src="logo.png" alt="Back to the README" width="90"></a>
</p>

<h1 align="center">Features</h1>

<p align="center">
  <a href="#tabs"><img src="screenshots/buttons/tabs.svg" width="134" height="40" alt="Tabs"></a>
  <a href="#address-options"><img src="screenshots/buttons/address-options.svg" width="154" height="40" alt="Address Options"></a>
  <a href="SETUP.md"><img src="screenshots/buttons/setup-guide.svg" width="162" height="40" alt="Full Setup Guide"></a>
</p>

<table>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/glass.svg" width="40" height="40" alt=""><br><strong>Liquid Glass</strong><br>See-through cards with a bright top edge, and a clear lens that glides to the open tab.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/wallpaper.svg" width="40" height="40" alt=""><br><strong>A Living Wallpaper</strong><br>Night, dawn, day and dusk, with sun, clouds, rain, storms and stars from the forecast.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/live.svg" width="40" height="40" alt=""><br><strong>Live Activities</strong><br>A service down, a door open, your team's match, the next meeting, the washer, Plex, Spotify or a download.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/folders.svg" width="40" height="40" alt=""><br><strong>Bookmark Folders</strong><br>Your bookmark groups as named buttons under the tabs.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/icons.svg" width="40" height="40" alt=""><br><strong>105 App Icons</strong><br>Outlines in each app's own colours. <a href="icons/">Browse them</a>.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/panels.svg" width="40" height="40" alt=""><br><strong>Matching Panels</strong><br>Home Assistant and Glance wear the same glass, with the styles in <a href="SETUP.md#extras">Extras</a>.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/banners.svg" width="40" height="40" alt=""><br><strong>Notification Banners</strong><br>New Gotify messages slide in like on a Mac. Urgent ones stay until closed.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/gameweek.svg" width="40" height="40" alt=""><br><strong>Gameweek Results</strong><br>Every Premier League match of the week, live.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/trends.svg" width="40" height="40" alt=""><br><strong>Trend Lines & Disks</strong><br>The last 24 hours on the server cards. Disks turn amber at 75% and red at 90%.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/fold.svg" width="40" height="40" alt=""><br><strong>Sections That Fold</strong><br>Click a heading to hide its figures, or use one switch for all.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/search.svg" width="40" height="40" alt=""><br><strong>Glass Search</strong><br>Start typing anywhere to open it.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/quiet.svg" width="40" height="40" alt=""><br><strong>Quiet by Default</strong><br>Healthy apps hide their dot until you hover, and an idle page fades to a dim clock.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="screenshots/chips/map.svg" width="40" height="40" alt=""><br><strong>A Map Behind the Lion</strong><br>The logo opens any page you like, here a <a href="https://github.com/LionCityGaming/homelab-map">network map that draws itself</a>.</td>
    <td width="50%" valign="top"><img src="screenshots/chips/devices.svg" width="40" height="40" alt=""><br><strong>Laptops & Phones</strong><br>Fewer cards per row on small screens, and phones get their own layout.</td>
  </tr>
</table>

## Tabs

| Tab | What's on It |
|---|---|
| **Home** | Servers, a Home Assistant panel, news and exchange rates |
| **Applications** | Every app, in six groups |
| **Calendars** | Calendars, a to-do list, the Premier League, recent downloads and upcoming releases |
| **Bookmarks** | Eight groups of links. Hidden while the folder buttons show, as they hold the same links |
| **Mobile** | Used automatically on phones: three disks, three server cards, then every app as a tile with its status dot |

## Address Options

Add these to the Homepage address to try things out. Combine them with `&`, for example `?mood=rain&sky=night`.

| Option | What It Does |
|---|---|
| `?mood=clear` `partly` `cloudy` `rain` `storm` | Shows that weather now |
| `&sky=day` `night` `dawn` `dusk` | The time of day to show it at |
| `?mood=cycle` | Steps through all eight looks |
| `?live=demo` | Sample Live Activities (`?live=0` turns them off) |
| `?note=test` | Two sample banners (`?note=hold` keeps them on screen) |
| `?idle=10` | Dims after 10 idle seconds (`?idle=0` never dims) |
| `?dock=0` | No folder buttons, and the Bookmarks tab comes back |
