// dp[S] = best sum whose used digits are exactly the set S. Merge two children via a (max,+) subset
// merge. Then fold in the node's own item: for every S disjoint from the node's mask m, relax dp[S|m]
// maxScore[u] = max over S of dp_u[S]; sum them modulo 1e9+7. O(n * 3^10)
/**
 * @param {number[]} vals
 * @param {number[]} par
 * @return {number}
 */
var goodSubtreeSum = function (vals, par) {
  const MOD = 1000000007;
  const n = vals.length;
  const FULL = 1 << 10;
  const NEG = -1;
  // digit mask per node (or -1 if a digit repeats)
  const mask = new Int32Array(n), value = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let x = vals[i], m = 0, ok = true;
    while (x > 0) { const d = x % 10; x = Math.floor(x / 10); if (m & (1 << d)) { ok = false; break; } m |= (1 << d); }
    mask[i] = ok ? m : -1;
    value[i] = vals[i];
  }
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);
  // post-order
  const order = [];
  const stack = [0];
  while (stack.length) { const u = stack.pop(); order.push(u); for (const c of children[u]) stack.push(c); }

  const dpOf = new Array(n);
  let ansSum = 0;
  for (let oi = order.length - 1; oi >= 0; oi--) {
    const u = order[oi];
    let dp = new Float64Array(FULL).fill(NEG);
    dp[0] = 0;
    for (const c of children[u]) {
      const cdp = dpOf[c];
      const nd = new Float64Array(FULL).fill(NEG);
      for (let S = 0; S < FULL; S++) {
        let best = NEG;
        for (let A = S; ; A = (A - 1) & S) {
          const a = dp[A], b = cdp[S ^ A];
          if (a >= 0 && b >= 0) { const v = a + b; if (v > best) best = v; }
          if (A === 0) break;
        }
        nd[S] = best;
      }
      dp = nd;
      dpOf[c] = null; // free
    }
    // add node u's own item
    const m = mask[u];
    if (m >= 0) {
      const v = value[u];
      for (let S = FULL - 1; S >= 0; S--) {
        if (dp[S] >= 0 && (S & m) === 0) {
          const cand = dp[S] + v;
          if (cand > dp[S | m]) dp[S | m] = cand;
        }
      }
    }
    let ms = 0;
    for (let S = 0; S < FULL; S++) if (dp[S] > ms) ms = dp[S];
    ansSum = (ansSum + (ms % MOD)) % MOD;
    dpOf[u] = dp;
  }
  return ansSum;
};
