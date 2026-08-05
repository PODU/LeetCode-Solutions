// days that have fallen out of the window (day <= i - w), then keep if fewer than m remain, otherwise discard. The
// greedy is forced by the rules and each day is enqueued/dequeued once, so it is O(n) amortized
/**
 * @param {number[]} arrivals
 * @param {number} w
 * @param {number} m
 * @return {number}
 */
var minArrivalsToDiscard = function (arrivals, w, m) {
  const kept = new Map(); // type -> { d: number[] (days), h: head index }
  let discards = 0;
  for (let i = 0; i < arrivals.length; i++) {
    const day = i + 1, t = arrivals[i];
    let q = kept.get(t);
    if (!q) { q = { d: [], h: 0 }; kept.set(t, q); }
    while (q.h < q.d.length && q.d[q.h] <= day - w) q.h++; // drop days outside the window
    if (q.d.length - q.h < m) q.d.push(day); // keep
    else discards++; // keeping would exceed m in this window
  }
  return discards;
};
