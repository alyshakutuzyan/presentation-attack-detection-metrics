# Liveness detection metrics: APCER, BPCER and ACER

Measure a liveness model the way the standards do: attack acceptance per attack type, real-user rejection, and the average.

## Background

'99% accurate' means nothing for a liveness model. What matters is how often an attack gets through (APCER) and how often a real person gets rejected (BPCER), and the attack side has to be reported per presentation attack type: print, screen replay, mask. This takes a labelled list of scores and gives you those numbers at a threshold, so you can compare models and thresholds with the same yardstick.

## Under the hood

- Each attack sample has a type and a score. Each bona fide sample has a score. A score at or above the threshold means the sample was accepted as live.
- APCER per attack type is the share of that type accepted as live. The overall APCER is the worst type, which is how the standard asks for it.
- BPCER is the share of bona fide samples rejected.
- ACER is the average of the overall APCER and BPCER.

## Try it

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd presentation-attack-detection-metrics
npm test
```

## Example

```js
import { padMetrics } from "./src/index.js";

const result = padMetrics(
  [
    {
      "type": "print",
      "score": 0.2
    },
    {
      "type": "print",
      "score": 0.7
    },
    {
      "type": "replay",
      "score": 0.1
    },
    {
      "type": "replay",
      "score": 0.3
    },
    {
      "type": "mask",
      "score": 0.6
    }
  ],
  [
    0.9,
    0.8,
    0.55,
    0.95
  ],
  0.5,
);
console.log(result);
```

Result:

```json
{
  "ok": true,
  "threshold": 0.5,
  "apcer": 1.0,
  "worst_attack_type": "mask",
  "bpcer": 0.0,
  "acer": 0.5,
  "per_attack_type": {
    "mask": {
      "samples": 1,
      "accepted": 1,
      "apcer": 1.0
    },
    "print": {
      "samples": 2,
      "accepted": 1,
      "apcer": 0.5
    },
    "replay": {
      "samples": 2,
      "accepted": 0,
      "apcer": 0.0
    }
  },
  "counts": {
    "attacks": 5,
    "bona_fide": 4
  }
}
```

Or from the command line:

```bash
node bin/cli.js '[{"type":"print","score":0.2},{"type":"print","score":0.7},{"type":"replay","score":0.1},{"type":"replay","score":0.3},{"type":"mask","score":0.6}]' '[0.9,0.8,0.55,0.95]' 0.5
```

## Caveats

- This is the metric arithmetic. A real evaluation also needs the protocol: attack instruments, subjects, capture conditions and enough samples.
- Scores must come from one model and one version. Re-run after every model update.
- Do not tune the threshold on the data you report the results on.

---

## Production use

FaceOnLive's liveness detection SDK reports a liveness score per capture, which is exactly the input this calculator needs for your own attack and bona fide test sets.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## Development

There are no test dependencies. Run `node --test`; the cases are data in `test/cases.json`, so adding one is a few lines of JSON.

## License

MIT, see [LICENSE](LICENSE).
