# Ha Ha Films Limited · Mj Morgan

A portfolio site for the productions made through **Ha Ha Films Limited** and the freelance work of **Miss Mj Morgan** (Producer / Line Producer).

It is a plain static site with no build step. Open `index.html` in a browser, or host the folder on GitHub Pages, Netlify or Vercel.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page layout: hero, filterable work grid, awards, about, contact |
| `css/style.css` | Warm palette: burgundy, rose gold, cream and taupe |
| `js/credits.js` | **The credit list.** Edit this to add, remove or correct productions |
| `js/app.js` | Filtering, search and the video player |

## Adding the videos

Each credit has a `youtube` field. Paste the video ID (the part after `watch?v=`) into it and the film will play inside the site, with its thumbnail on the card:

```js
{ title: "Sexbomb", artist: "Tom Jones", ..., youtube: "AbCdEfGhIjK" },
```

If the field is empty, the **Watch on YouTube** button searches YouTube for that production instead.

## Banners

- `banner: "haha"` — produced through Ha Ha Films Limited
- `banner: "mj"` — worked on freelance as Miss Mj Morgan

Credits were compiled from the Credit Listing 2019, MJMorgan Additional Credits, MJ Resume 2023 and CV Profile 2025 documents.
