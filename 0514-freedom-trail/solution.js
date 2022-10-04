/**
 * @param {string} ring
 * @param {string} key
 * @return {number}
 */
var findRotateSteps = function(ring, key) {
  const n = ring.length;
  const pos = new Map();
  for (let i = 0; i < n; i++) {
    const c = ring[i];
    if (!pos.has(c)) pos.set(c, []);
    pos.get(c).push(i);
  }

  let prev = new Map([[0, 0]]);

  for (const ch of key) {
    const cur = new Map();
    for (const p of pos.get(ch)) {
      let best = Infinity;
      for (const [prevPos, cost] of prev) {
        const diff = Math.abs(p - prevPos);
        const rot = Math.min(diff, n - diff);
        best = Math.min(best, cost + rot);
      }
      cur.set(p, best + 1); // +1 to press the button
    }
    prev = cur;
  }

  let ans = Infinity;
  for (const cost of prev.values()) ans = Math.min(ans, cost);
  return ans;
};
