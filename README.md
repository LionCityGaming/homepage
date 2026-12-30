<p align="center">
  <img src="logo.png" alt="Lion City Gaming" width="140">
</p>

<h1 align="center">Lion City Gaming</h1>
<p align="center">A Liquid Glass <a href="https://gethomepage.dev">Homepage</a> dashboard for a self-hosted homelab.</p>

<p align="center">
  <a href="https://github.com/gethomepage/homepage/releases"><img src="https://img.shields.io/github/v/release/gethomepage/homepage?style=flat-square&label=Homepage&color=0a84ff" alt="Homepage"></a>
  <a href="#license"><img src="https://img.shields.io/badge/License-MIT-30d158?style=flat-square" alt="License"></a>
  <a href="#screenshots"><img src="https://img.shields.io/badge/Services-59-ff9f0a?style=flat-square" alt="Services"></a>
  <a href="https://github.com/LionCityGaming/homepage/commits/main"><img src="https://img.shields.io/github/last-commit/LionCityGaming/homepage?style=flat-square&color=bf5af2" alt="Last Commit"></a>
</p>

![The Home tab](screenshots/home.webp)

<p align="center">
  <a href="#screenshots"><img src="screenshots/contents/screenshots.svg" width="134" height="40" alt="Screenshots"></a>
  <a href="#setup"><img src="screenshots/contents/setup.svg" width="134" height="40" alt="Setup"></a>
  <a href="CONFIGURATION.md"><img src="screenshots/contents/configuration.svg" width="134" height="40" alt="Configuration"></a>
</p>

- Clear glass cards in the style of macOS 26
- A wallpaper that follows the time of day and the weather
- Live boxes in the menu bar, only while something is happening
- Bookmark folders as buttons, and search from anywhere
- [105 app icons](icons/) in one outline style
- Matching styles for Home Assistant, Glance and phones

[Everything it does](CONFIGURATION.md#everything-it-does)

## Screenshots

https://github.com/user-attachments/assets/1fdeeb92-1331-4f36-8eeb-dd32a0a64935

![The Applications tab](screenshots/applications.webp)

![The Calendars tab](screenshots/calendars.webp)

![The menu bar with sample Live Activities](screenshots/menu-bar.webp)

![The phone view, top to bottom](screenshots/phones.webp)

<details>
<summary><strong>More Screenshots</strong></summary>
<br>

![Every section folded](screenshots/applications-folded.webp)

![A bookmark folder open](screenshots/folders.webp)

![This gameweek's matches](screenshots/gameweek.webp)

![A clear night](screenshots/night.webp)

![Notification banners](screenshots/notifications.webp)

![All the icons](screenshots/icons.webp)

</details>

## Setup

1. Copy the files into your Homepage `config` folder, and `icons/` into its images folder.
2. Copy `.env.example` to `.env` and fill in what you use.
3. Delete the services you don't run.
4. Restart Homepage.

[The steps in detail](CONFIGURATION.md#setup-in-detail)

## License

[MIT](LICENSE). [Credits](CONFIGURATION.md#credits)
