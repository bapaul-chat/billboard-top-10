# Daily Billboard Top 10

A mobile-friendly public website starter that retrieves the current Billboard Hot 100 page, displays its top ten entries, and provides Spotify search, YouTube music-video search, and artist-information links.

## Important notes
- Billboard Hot 100 rankings are normally updated weekly, not daily. The site checks the source hourly and displays the latest chart available.
- Billboard may change its page markup or restrict automated access. If that happens, the chart will show an error and link visitors to Billboard's official chart.
- This project links to Spotify and YouTube search results; it does not stream music or guarantee that a particular video is official.
- Artist images and short descriptions are requested from Wikipedia when available. This is not guaranteed for every artist.
- Before public or commercial use, review Billboard's terms and obtain any permissions/licences needed for chart data, branding, artwork, and other third-party material. This site is not affiliated with Billboard.

## Publish it free on Vercel
1. Create a GitHub account at https://github.com if you do not already have one.
2. Create a new repository named `daily-billboard-top10`.
3. Upload all files and folders from this project ZIP to that repository (keep the folder structure).
4. Sign in at https://vercel.com using GitHub.
5. Choose **Add New → Project**, import `daily-billboard-top10`, and select **Deploy**.
6. Vercel will provide a public address, for example `https://your-project-name.vercel.app`. Copy that address and share it on Handshake.

## Run locally (optional)
Install Node.js LTS from https://nodejs.org, unzip this project, open a terminal in the project folder, then run:
```bash
npm install
npm run dev
```
Open http://localhost:3000.
