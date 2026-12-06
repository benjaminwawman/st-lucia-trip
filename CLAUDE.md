# St Lucia Trip app

A static web app (PWA) for Ben and Sophia's St Lucia trip, 14 to 23 December 2026. It installs to an iPhone home screen and works offline. There is no build step:

- `index.html` holds all markup, styles, content and script. The trip content is in the `DATA` section at the top of the script; `SYNC_DB` in `SETTINGS` is the Firebase Realtime Database URL (empty = no sharing).
- `sw.js` is the service worker that saves every file on the phone for offline use.
- `manifest.webmanifest`, `icons/`, `fonts/` (Jost, SIL Open Font License) and `img/piton.jpg` (Petit Piton by Jayen466, public domain, Wikimedia Commons) complete the app.
- `database.rules.json` holds the Firebase security rules to paste into the console.

Live data: the home screen fetches weather from Open-Meteo and the exchange rate from open.er-api.com (both free, no key), and caches them for offline use.

## Sharing between the two phones

Ticks, added and removed packing items, shortlisted excursions and booking refs sync through Firebase Realtime Database over REST (EventSource stream + PUT/DELETE), under `/trips/<trip code>`. The trip code is created in the app (Info, then Sharing) and typed into the other phone; it is never in the code. Writes made offline queue on the phone and send when it's back online. If you change the data shape, update `database.rules.json` and the rules in the Firebase console.

## Publish it (GitHub Pages)

Service workers only run over HTTPS, so the app must be hosted before it can be installed.

1. Check the GitHub CLI is installed and logged in: `gh auth status`. If not logged in, run `gh auth login --web` and let Ben finish the login in his browser. If `gh` is missing, install it with `brew install gh`.
2. From this folder: `git init -b main && git add -A && git commit -m "St Lucia trip app"`
3. `gh repo create st-lucia-trip --public --source=. --push`
4. Turn on Pages: `gh api -X POST "repos/$(gh api user -q .login)/st-lucia-trip/pages" -f "source[branch]=main" -f "source[path]=/"`
5. The site goes live at `https://<github-username>.github.io/st-lucia-trip/` within a few minutes. Poll it with `curl -sI` until it returns 200, then give Ben the link.

No GitHub account and Ben doesn't want one? Use Netlify instead: `npx netlify-cli deploy --prod --dir .` (needs a free Netlify login).

## Install on iPhone

Open the link in Safari, tap Share, then Add to Home Screen. Open the app once from the home screen while online so it saves itself, then test it in Aeroplane Mode.

## Changing content

- Edit the `DATA` section in `index.html`.
- Keep every item `id` the same, because ticks are stored against them. New items need new ids.
- Items Ben and Sophia add in the app live in Firebase, not in the code.
- After any change, bump `CACHE_VERSION` in `sw.js`, commit and push. Phones pick up the update the next time the app is opened online.

## Privacy

The site is public. Never put booking references, insurance policy numbers, surnames, personal phone numbers, the trip code or the travellers' home address or town into the code. Ben types booking references into the app (Info, then Bookings); with sharing on they're stored in Firebase under the private trip code, otherwise only on that phone.
