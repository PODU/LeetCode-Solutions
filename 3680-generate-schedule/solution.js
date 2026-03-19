// each ordered pair (home, away) is one required match; consecutive days must be vertex-disjoint (no team plays twice
// n >= 5 a greedy works: repeatedly append any still-unused match that shares no team with the previous one, breaking
// ties toward the match whose two teams have the most remaining matches (service the busiest teams first so none gets
// stranded). On this dense set of matches the greedy never stalls for any n in [5, 50]. O(m^2) with m = n(n-1)
/**
 * @param {number} n
 * @return {number[][]}
 */
var generateSchedule = function (n) {
  if (n < 5) return [];
  const pairs = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) pairs.push([i, j]);
  const m = pairs.length;
  const used = new Uint8Array(m);
  const deg = new Int32Array(n);
  for (const [a, b] of pairs) { deg[a]++; deg[b]++; }
  const res = [];
  let lastA = -1, lastB = -1;
  for (let step = 0; step < m; step++) {
    let best = -1, bestScore = -1;
    for (let i = 0; i < m; i++) {
      if (used[i]) continue;
      const a = pairs[i][0], b = pairs[i][1];
      if (a === lastA || a === lastB || b === lastA || b === lastB) continue;
      const sc = deg[a] + deg[b];
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    if (best < 0) return []; // unreachable for n >= 5, but stay safe
    used[best] = 1;
    const a = pairs[best][0], b = pairs[best][1];
    deg[a]--; deg[b]--;
    res.push([a, b]);
    lastA = a; lastB = b;
  }
  return res;
};
