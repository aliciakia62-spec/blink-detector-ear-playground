# Blink detection from eye landmarks (eye aspect ratio) (runs in your browser)

Turn a stream of eye landmarks into a blink count you can use as a liveness challenge.

Asking someone to blink is the most familiar active liveness challenge. Whatever landmark model you use, the maths on top is the same: the eye aspect ratio collapses when the eyelid closes, and a real blink is a short dip with a recovery. This is that logic on its own, with the parts that usually go wrong handled: single-frame noise and eyes that simply stay shut.

## Quick start

Open `index.html` through any static server. ES modules do not load from `file://`, so from the repository folder:

```bash
cd blink-detector-ear-playground
python -m http.server 8000
# then open http://localhost:8000
```

Everything runs in the browser and nothing is uploaded. To host it, publish the repo with GitHub Pages (Settings, Pages, deploy from the main branch).

## Example

The logic lives in `src/core.js` and has no DOM dependency, so you can import it into your own page or bundler too:

```js
import { countBlinks } from "./src/core.js";

const result = countBlinks(
  [
    0.31,
    0.3,
    0.12,
    0.11,
    0.29,
    0.3,
    0.1,
    0.3,
    0.31,
    0.3
  ],
  30,
);
console.log(result);
```

## Details

- `eye_aspect_ratio` takes the six eye points in the usual order (outer corner, two upper lid points, inner corner, two lower lid points) and returns (|p2-p6| + |p3-p5|) / (2 |p1-p4|).
- `count_blinks` scans a series of ratios for runs below a threshold (0.21 by default).
- A run counts as a blink if it lasts at least 2 frames, at most 400 ms at your frame rate, and the eye opens again afterwards.
- Returns each event with its frame range and duration in milliseconds.

## What it does not do

- The threshold depends on the landmark model and on the person. Calibrate it per model, or per session using the open-eye baseline.
- A printed photo with cut-out eyes or a replayed video can blink. Blink detection is one signal in a liveness design, not a verdict.

## Contributing

`node --test` runs the test suite. Every case is a small input and the output it must produce, kept in `test/cases.json`.

## Beyond this repo

For a production liveness check, FaceOnLive's liveness detection SDK provides passive anti-spoofing, so you do not have to tune landmark thresholds yourself.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
