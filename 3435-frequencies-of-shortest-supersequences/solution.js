// every word has length 2. "cc" forces letter c to appear at least twice (mandatory double). "ab"
// (a!=b) adds a directed constraint a-before-b. Placing each letter once works iff the constraint
// graph is acyclic; a letter that appears twice (once early, once late) satisfies both directions,
// i.e. removing it from the graph. So the minimum-length SCS doubles the mandatory letters plus a
// (non-permutation) SCS. With <=16 letters, enumerate subsets of the edge-involved non-mandatory
/**
 * @param {string[]} words
 * @return {number[][]}
 */
var supersequences = function (words) {
  const present = new Set();
  const mustDouble = new Set();
  const edgeSet = new Set();
  for (const w of words) {
    present.add(w[0]); present.add(w[1]);
    if (w[0] === w[1]) mustDouble.add(w[0]);
    else edgeSet.add(w[0] + w[1]);
  }
  const letters = [...present].sort();
  const L = letters.length;
  const idx = new Map(letters.map((c, i) => [c, i]));
  const E = [...edgeSet].map(e => [idx.get(e[0]), idx.get(e[1])]);

  let mandMask = 0;
  for (const c of mustDouble) mandMask |= (1 << idx.get(c));

  // candidate letters that could be doubled to break cycles: those with an edge, not mandatory
  const involved = new Set();
  for (const [a, b] of E) { involved.add(a); involved.add(b); }
  const cand = [...involved].filter(i => ((mandMask >> i) & 1) === 0);
  const C = cand.length;

  const isAcyclic = (removedMask) => {
    const indeg = new Int32Array(L);
    const adj = Array.from({ length: L }, () => []);
    const alive = (v) => ((removedMask >> v) & 1) === 0;
    let aliveCnt = 0;
    for (let v = 0; v < L; v++) if (alive(v)) aliveCnt++;
    for (const [a, b] of E) if (alive(a) && alive(b)) { adj[a].push(b); indeg[b]++; }
    const q = [];
    for (let v = 0; v < L; v++) if (alive(v) && indeg[v] === 0) q.push(v);
    let cnt = 0;
    while (q.length) { const u = q.pop(); cnt++; for (const w of adj[u]) if (--indeg[w] === 0) q.push(w); }
    return cnt === aliveCnt;
  };

  let bestSize = Infinity;
  const chosenMasks = [];
  for (let mask = 0; mask < (1 << C); mask++) {
    let size = 0;
    for (let b = 0; b < C; b++) if ((mask >> b) & 1) size++;
    if (size > bestSize) continue;
    let removed = mandMask;
    for (let b = 0; b < C; b++) if ((mask >> b) & 1) removed |= (1 << cand[b]);
    if (isAcyclic(removed)) {
      if (size < bestSize) { bestSize = size; chosenMasks.length = 0; }
      chosenMasks.push(removed);
    }
  }

  const seen = new Set();
  const out = [];
  for (const removed of chosenMasks) {
    if (seen.has(removed)) continue;
    seen.add(removed);
    const f = new Array(26).fill(0);
    for (let i = 0; i < L; i++) {
      const c = letters[i].charCodeAt(0) - 97;
      f[c] = ((removed >> i) & 1) ? 2 : 1;
    }
    out.push(f);
  }
  return out;
};
