# Sudoku Mortis

The English and Spanish website for [Sudoku Mortis](https://sudokumortis.com/). Each language has a home page, support information and a privacy policy. The site uses plain HTML, CSS and local assets.

## Preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory and open [localhost](http://127.0.0.1:8000/). Check both languages and the corresponding pages under `/es/` before publishing.

## Publish

GitHub Pages serves the root of the `main` branch. Keep `CNAME` set to `sudokumortis.com` and preserve `.nojekyll`. Cloudflare manages DNS. The bare domain and www should both resolve to this Pages site.

## App Store link

The home pages and the case invitation use the game's own icon and localized release status. Once the game is available, replace the “Coming soon” links with Apple’s [localized download badges](https://developer.apple.com/app-store/marketing/guidelines/) in both languages. Keep the destination `https://apps.apple.com/app/id6774168242`.

## Case invitations

Daily and Endless challenges use `https://sudokumortis.com/case/?code=BPUKF44J`. Keep the trailing slash so GitHub Pages needs no redirect. The page selects English or Spanish from the browser and keeps the code when switching languages. To test copying, serve it on localhost or HTTPS. Try a missing code, an invalid code and a valid invitation. Only a valid invitation should offer Copy.

Keep the theme count and seed format in `case/invitation.js` aligned with SeedCode in NoirDomain. Keep `.nojekyll` and the extensionless `.well-known/apple-app-site-association` file. Verify that the HTTPS association URL returns 200 directly and matches Apple's cache at `https://app-site-association.cdn-apple.com/a/v1/sudokumortis.com`. Only invitations should open the app.

## Fonts

[Limelight](assets/Limelight-OFL.txt) and [Special Elite](assets/SpecialElite-Apache-2.0.txt) are bundled with their licenses.
