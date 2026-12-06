# St Lucia Trip app

A static web app (PWA) for Ben and Sophia's St Lucia trip, 14 to 23 December 2026. It installs to an iPhone home screen and works offline. There is no build step:

- `index.html` holds all markup, styles, content and script. The trip content is in the `DATA` section at the top of the script.
- `sw.js` is the service worker that saves every file on the phone for offline use.
- `manifest.webmanifest`, `icons/` and `fonts/` (Jost, SIL Open Font License) complete the app.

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
- Keep every item `id` the same, because ticks saved on the phones are stored against them.
- After any change, bump `CACHE_VERSION` in `sw.js`, commit and push. Phones pick up the update the next time the app is opened online.

## Privacy

The site is public. Never put booking references, surnames, phone numbers or home addresses of the travellers into the code. Ben types booking references into the app on his phone (Info, then My bookings), and they stay in that phone's storage.
