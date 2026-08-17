# yupi-embed

Drop a playable browser game into any page with one line of HTML.

Games come from [yupi.io](https://yupi.io), a free HTML5 game portal with 22,000+
titles. The `/embed/` endpoint is served with `Content-Security-Policy:
frame-ancestors *`, so the games can be framed from any origin — this library is
just a small wrapper that builds the iframe properly.

No dependencies. No build step. No tracking. ~2 KB.

## Use it

```html
<div data-yupi-game="football-bros" data-ratio="16:9"></div>
<script src="https://cdn.jsdelivr.net/gh/USERNAME/yupi-embed-sdk/yupi-embed.js"></script>
```

Every `[data-yupi-game]` element on the page is mounted automatically.

### Or call it directly

```js
YupiEmbed.mount('#slot', 'soccer-random', { ratio: '16:9' });
```

| Option  | Default | What it does |
|---------|---------|--------------|
| `ratio` | `16:9`  | Aspect ratio kept while the container resizes |
| `title` | auto    | `title` attribute on the iframe, for screen readers |
| `lazy`  | `true`  | `loading="lazy"` — the game loads when scrolled into view |

## Finding a slug

The slug is the last part of a game's URL on yupi.io:

```
https://yupi.io/game/football-bros   ->   football-bros
https://yupi.io/game/soccer-random   ->   soccer-random
https://yupi.io/game/tank-trouble    ->   tank-trouble
```

A slug with no matching game renders a small "game unavailable" notice rather
than a blank frame, so a typo does not leave a hole in your layout.

## Without the library

Nothing here is required — a plain iframe works:

```html
<iframe src="https://yupi.io/embed/football-bros"
        width="960" height="540" style="border:0"
        allow="autoplay; fullscreen; gamepad" allowfullscreen></iframe>
```

The library exists for the parts that are tedious by hand: keeping the aspect
ratio, lazy loading, and mounting several games from markup.

## Notes

- Games are third-party HTML5 titles distributed for embedding. They may show
  their own ads inside the frame — that is the provider's, not this library's.
- `/embed/` is `noindex` and disallowed in robots.txt, so embedding a game does
  not create duplicate content for either site.
- Two-player games generally need a keyboard; the game page on yupi.io lists the
  controls for each one.

## Licence

MIT — see [LICENSE](LICENSE).
