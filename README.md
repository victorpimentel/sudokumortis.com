# Sudoku Mortis

The English and Spanish website for [Sudoku Mortis](https://sudokumortis.com/). Each language has a home page, support information and a privacy policy. The site uses plain HTML, CSS and local assets.

## Preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory and open [localhost](http://127.0.0.1:8000/). Check both languages and the corresponding pages under `/es/` before publishing.

## Publish

GitHub Pages serves the root of the `main` branch. Keep `CNAME` set to `sudokumortis.com` and preserve `.nojekyll`. Cloudflare manages DNS. The bare domain and www should both resolve to this Pages site.

## Fonts

[Limelight](assets/Limelight-OFL.txt) and [Special Elite](assets/SpecialElite-Apache-2.0.txt) are bundled with their licenses.
