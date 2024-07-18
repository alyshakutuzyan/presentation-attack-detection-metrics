import { padMetrics } from "../src/index.js";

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
