# 桜 Para o Nico

A small, phone-first gift page: Santa is late, but he brought a **Sakura Pavilion** 3D wooden puzzle.
Plain HTML, CSS and JavaScript, no build step. Portuguese and English (follows the phone's language,
with a toggle).

Live: https://beatrizferreirasw.github.io/nico/

## The experience
1. Snowy night: tap the paper lantern to light it.
2. Santa's letter (he got lost among the cherry trees of Kyoto).
3. The gift, wrapped in a furoshiki: pull the knot down (or tap it 3×, or shake the phone).
4. Snow turns to sakura petals and the Sakura Pavilion is revealed (tap the petals to make them chime).
5. Drag the slider from loose pieces to the finished pavilion, then swipe through the photos.
6. Draw an omikuji (shake or tap the box) for a fortune, then "Merry Christmas, Nico!".

## Run locally
```bash
python3 -m http.server 8770
```
Then open http://localhost:8770.

## Files
- `index.html`, `style.css`, `app.js`: the page (texts for both languages are at the top of `app.js`)
- `img/`: product photos
- `.github/workflows/deploy.yml`: publishes the site to GitHub Pages on every push to `main`
