<p align="center">
  <a href="screenshots/home.webp"><img src="screenshots/readme-banner.webp" alt="Lion City Gaming: A Liquid Glass Dashboard for Homepage"></a>
</p>

<p align="center">
  <a href="https://github.com/gethomepage/homepage/releases"><img src="https://img.shields.io/github/v/release/gethomepage/homepage?style=flat-square&label=Homepage&color=0a84ff" alt="Homepage"></a>
  <a href="#license--credits"><img src="https://img.shields.io/badge/License-MIT-30d158?style=flat-square" alt="License"></a>
  <a href="#screenshots"><img src="https://img.shields.io/badge/Services-59-ff9f0a?style=flat-square" alt="Services"></a>
  <a href="https://github.com/LionCityGaming/homepage/commits/main"><img src="https://img.shields.io/github/last-commit/LionCityGaming/homepage?style=flat-square&color=bf5af2" alt="Last Commit"></a>
</p>

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/glass.svg" width="40" height="48" alt=""><strong>Liquid Glass</strong><br>Clear cards in the style of macOS 26</td>
    <td width="2000"><img align="left" src="screenshots/chips/wallpaper.svg" width="40" height="48" alt=""><strong>A Living Wallpaper</strong><br>Follows the time of day and the weather</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/live.svg" width="40" height="48" alt=""><strong>Live Activities</strong><br>Shows up only when something happens</td>
    <td width="2000"><img align="left" src="screenshots/chips/folders.svg" width="40" height="48" alt=""><strong>Folders & Search</strong><br>Bookmarks as buttons, instant search</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/icons.svg" width="40" height="48" alt=""><strong>105 App Icons</strong><br>One outline style, <a href="icons/">free to download</a></td>
    <td width="2000"><img align="left" src="screenshots/chips/panels.svg" width="40" height="48" alt=""><strong>Matching Panels</strong><br>Home Assistant and Glance match too</td>
  </tr>
</table>

<a href="FEATURES.md"><img src="screenshots/buttons/all-features.svg" width="134" height="40" alt="All Features"></a>

## Video Tour

https://github.com/user-attachments/assets/1fdeeb92-1331-4f36-8eeb-dd32a0a64935

## Screenshots

**Applications**

![The Applications tab](screenshots/applications.webp)

**Menu Bar & Live Activities**

![The menu bar with sample Live Activities](screenshots/menu-bar.webp)

<table>
  <tr>
    <td width="50%" align="center"><a href="screenshots/phones.webp"><img src="screenshots/small/phones.webp" alt="On Phones"></a><br><strong>On Phones</strong></td>
    <td width="50%" align="center"><a href="screenshots/calendars.webp"><img src="screenshots/small/calendars.webp" alt="Calendars"></a><br><strong>Calendars</strong></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="screenshots/folders.webp"><img src="screenshots/small/folders.webp" alt="Bookmark Folders"></a><br><strong>Bookmark Folders</strong></td>
    <td width="50%" align="center"><a href="screenshots/gameweek.webp"><img src="screenshots/small/gameweek.webp" alt="Gameweek Results"></a><br><strong>Gameweek Results</strong></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="screenshots/night.webp"><img src="screenshots/small/night.webp" alt="Home on a Clear Night"></a><br><strong>Home on a Clear Night</strong></td>
    <td width="50%" align="center"><a href="screenshots/applications-folded.webp"><img src="screenshots/small/applications-folded.webp" alt="Applications, Folded"></a><br><strong>Applications, Folded</strong></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="screenshots/notifications.webp"><img src="screenshots/small/notifications.webp" alt="Notification Banners"></a><br><strong>Notification Banners</strong></td>
    <td width="50%" align="center"><a href="screenshots/icons.webp"><img src="screenshots/small/icons.webp" alt="Icon Set"></a><br><strong>Icon Set</strong></td>
  </tr>
</table>

## Setup

<table>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-1-copy.svg" width="40" height="48" alt=""><strong>Copy the Files</strong><br>Put <a href="compose.yaml"><code>compose.yaml</code></a> in a new folder, and the <a href="SETUP.md#files">config files</a> in a <code>config</code> folder inside it.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-2-icons.svg" width="40" height="48" alt=""><strong>Add the Icons</strong><br>Copy the whole <a href="icons/"><code>icons</code></a> folder into an <code>images</code> folder beside <code>compose.yaml</code>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-3-fill.svg" width="40" height="48" alt=""><strong>Fill In Your Details</strong><br>Copy <a href=".env.example"><code>.env.example</code></a> to <code>.env</code> and fill it in. Only <code>HOMEPAGE_ALLOWED_HOSTS</code> is required.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-4-remove.svg" width="40" height="48" alt=""><strong>Remove What You Don't Run</strong><br>Delete those services from <a href="services.yaml"><code>services.yaml</code></a>.</td>
  </tr>
  <tr>
    <td width="2000"><img align="left" src="screenshots/chips/step-5-start.svg" width="40" height="48" alt=""><strong>Start It</strong><br>Run <code>docker compose up -d</code>.</td>
  </tr>
</table>

<a href="SETUP.md"><img src="screenshots/buttons/setup-guide.svg" width="162" height="40" alt="Full Setup Guide"></a>

## License & Credits

Free to use, change and share under the [MIT license](LICENSE).

The icons, fonts and data come from the projects listed in the [credits](CREDITS.md).
