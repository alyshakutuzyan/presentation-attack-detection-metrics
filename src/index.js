// APCER / BPCER / ACER for presentation attack detection (liveness) evaluation.
export function padMetrics(attacks, bonaFide, threshold) {
  if (!attacks.length || !bonaFide.length) return { ok: false, error: "need at least one attack sample and one bona fide sample" };
  const byType = {};
  for (const a of attacks) (byType[a.type] ||= []).push(a.score);
  const perType = {};
  for (const t of Object.keys(byType).sort()) {
    const scores = byType[t];
    const accepted = scores.filter((s) => s >= threshold).length;
    perType[t] = { samples: scores.length, accepted, apcer: accepted / scores.length };
  }
  const apcer = Math.max(...Object.values(perType).map((v) => v.apcer));
  const worst = Object.keys(perType).sort().find((t) => perType[t].apcer === apcer);
  const rejected = bonaFide.filter((s) => s < threshold).length;
  const bpcer = rejected / bonaFide.length;
  return { ok: true, threshold, apcer, worst_attack_type: worst, bpcer, acer: (apcer + bpcer) / 2, per_attack_type: perType,
    counts: { attacks: attacks.length, bona_fide: bonaFide.length } };
}
