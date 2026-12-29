# gaab7564.github.io

The personal website of Gab7564: **https://gaab7564.github.io/**

Plain HTML, CSS and JavaScript. There is no framework, no build step and no request to other servers: GitHub Pages
serves the files of the `main` branch as they are.

## Structure

| Path | Contents |
|---|---|
| `index.html` | the page, with all its text and links |
| `404.html` | the page for wrong addresses |
| `css/style.css` | the style of both pages, and the animation of the boot sequence |
| `js/boot.js` | decides whether to show the boot sequence, skips it and ends it |
| `js/main.js` | moves the sky while the page scrolls, copies the email address |
| `fonts/` | pixel fonts, with their licence |
| `img/` | avatar, wordmark, sky, icons and the picture for link previews |
| `img/icons/` | one 20 x 20 pixel icon for each interest |

The page works without JavaScript too. With "reduce motion" turned on in the system, nothing moves and the boot
sequence is not shown.

## Run it locally

The paths start from the root of the site, so the files need a web server. With Python:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/. The boot sequence is shown once per browser session: to see it again, open the page
in a new private window.

## Add a project

1. In `index.html`, find the comment that starts with `PROJECT` and copy everything from there to `END OF PROJECT`.
2. Paste it right below, and change the picture, the name, the description, the details and the two links.
3. Put the picture in `img/`. A square drawing of 26 x 26 pixels, or any SVG file, fits the frame.
