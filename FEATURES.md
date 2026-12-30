<p align="center">
  <a href="README.md"><img src="screenshots/banner-features.webp" alt="Features: Everything This Dashboard Does"></a>
</p>

<p align="center">
  <a href="#tabs"><img src="screenshots/buttons/tabs.svg" width="134" height="40" alt="Tabs"></a>
  <a href="#address-options"><img src="screenshots/buttons/address-options.svg" width="154" height="40" alt="Address Options"></a>
  <a href="SETUP.md"><img src="screenshots/buttons/setup-guide.svg" width="162" height="40" alt="Full Setup Guide"></a>
</p>

<table>
  <tr>
    <td width="66"><img src="screenshots/chips/glass.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Liquid Glass</strong><br>See-through cards with a bright top edge, and a clear lens that glides to the open tab.</td>
    <td width="66"><img src="screenshots/chips/wallpaper.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>A Living Wallpaper</strong><br>Night, dawn, day and dusk, with sun, clouds, rain, storms and stars from the forecast.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/live.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Live Activities</strong><br>A service down, a door open, your team's match, the next meeting, the washer, Plex, Spotify or a download.</td>
    <td width="66"><img src="screenshots/chips/folders.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Bookmark Folders</strong><br>Your bookmark groups as named buttons under the tabs.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/icons.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>105 App Icons</strong><br>Outlines in each app's own colours. <a href="icons/">Browse them</a>.</td>
    <td width="66"><img src="screenshots/chips/panels.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Matching Panels</strong><br>Home Assistant and Glance wear the same glass, with the styles in <a href="SETUP.md#extras">Extras</a>.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/banners.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Notification Banners</strong><br>New Gotify messages slide in like on a Mac. Urgent ones stay until closed.</td>
    <td width="66"><img src="screenshots/chips/gameweek.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Gameweek Results</strong><br>Every Premier League match of the week, live.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/trends.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Trend Lines & Disks</strong><br>The last 24 hours on the server cards. Disks turn amber at 75% and red at 90%.</td>
    <td width="66"><img src="screenshots/chips/fold.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Sections That Fold</strong><br>Click a heading to hide its figures, or use one switch for all.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/search.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Glass Search</strong><br>Start typing anywhere to open it.</td>
    <td width="66"><img src="screenshots/chips/quiet.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Quiet by Default</strong><br>Healthy apps hide their dot until you hover, and an idle page fades to a dim clock.</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/map.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>A Map Behind the Lion</strong><br>The logo opens any page you like, here a <a href="https://github.com/LionCityGaming/homelab-map">network map that draws itself</a>.</td>
    <td width="66"><img src="screenshots/chips/devices.svg" width="40" height="40" alt=""></td>
    <td width="352"><strong>Laptops & Phones</strong><br>Fewer cards per row on small screens, and phones get their own layout.</td>
  </tr>
</table>

## Tabs

<table>
  <tr>
    <td width="50%" valign="top"><a href="screenshots/home.webp"><img src="screenshots/small/home.webp" alt="Home"></a><br><strong>Home</strong><br>Servers, a Home Assistant panel, news and exchange rates</td>
    <td width="50%" valign="top"><a href="screenshots/applications.webp"><img src="screenshots/small/applications.webp" alt="Applications"></a><br><strong>Applications</strong><br>Every app, in six groups</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="screenshots/calendars.webp"><img src="screenshots/small/calendars.webp" alt="Calendars"></a><br><strong>Calendars</strong><br>Calendars, a to-do list, the Premier League, recent downloads and upcoming releases</td>
    <td width="50%" valign="top"><a href="screenshots/phones.webp"><img src="screenshots/small/phones.webp" alt="Mobile"></a><br><strong>Mobile</strong><br>Used automatically on phones: disks, servers, then every app with its status dot</td>
  </tr>
</table>

There is a **Bookmarks** tab too, with the same links as the folder buttons. It stays hidden while they show.

## Address Options

Add these to the Homepage address to try things out. Combine them with `&`, for example `?mood=rain&sky=night`.

<table>
  <tr>
    <td width="66"><img src="screenshots/chips/wallpaper.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Weather</strong><br><code>?mood=clear</code> <code>partly</code> <code>cloudy</code> <code>rain</code> <code>storm</code>, or <code>?mood=cycle</code> to step through all eight looks</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/moon.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Time of Day</strong><br><code>&amp;sky=day</code> <code>night</code> <code>dawn</code> <code>dusk</code>, together with a weather</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/live.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Live Activities</strong><br><code>?live=demo</code> shows samples, <code>?live=0</code> turns them off</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/banners.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Notification Banners</strong><br><code>?note=test</code> shows two samples, <code>?note=hold</code> keeps them on screen</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/clock.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Idle Dimming</strong><br><code>?idle=10</code> dims after 10 seconds, <code>?idle=0</code> never dims</td>
  </tr>
  <tr>
    <td width="66"><img src="screenshots/chips/folders.svg" width="40" height="40" alt=""></td>
    <td width="900"><strong>Folder Buttons</strong><br><code>?dock=0</code> hides them and brings the Bookmarks tab back</td>
  </tr>
</table>
