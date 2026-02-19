// extend by moving a to an unused neighbor a' and b to a different unused neighbor b' whose labels match,
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} label
 * @return {number}
 */
var maxLen = function (n, edges, label) {
  const adj = new Int32Array(n); // neighbor bitmask per node
  for (const [u, v] of edges) { adj[u] |= 1 << v; adj[v] |= 1 << u; }
  const lab = new Int8Array(n);
  for (let i = 0; i < n; i++) lab[i] = label.charCodeAt(i) - 97;
  const FULL = 1 << n;
  const memo = new Int8Array(n * n * FULL).fill(-1);
  // returns max additional length (pairs*2) reachable from state (a,b,mask), a and b already placed
  const solve = (a, b, mask) => {
    const key = (a * n + b) * FULL + mask;
    const cached = memo[key];
    if (cached !== -1) return cached;
    let best = 0;
    let na = adj[a] & ~mask;
    while (na) {
      const ap = na & -na; na ^= ap;
      const ai = 31 - Math.clz32(ap);
      let nb = adj[b] & ~mask & ~ap;
      while (nb) {
        const bp = nb & -nb; nb ^= bp;
        const bi = 31 - Math.clz32(bp);
        if (lab[ai] !== lab[bi]) continue;
        const got = 2 + solve(ai, bi, mask | ap | bp);
        if (got > best) best = got;
      }
    }
    memo[key] = best;
    return best;
  };
  let ans = n >= 1 ? 1 : 0;
  // odd center: single node
  for (let c = 0; c < n; c++) {
    const got = 1 + solve(c, c, 1 << c);
    if (got > ans) ans = got;
  }
  // even center: an equal-labelled edge
  for (const [u, v] of edges) {
    if (lab[u] === lab[v]) {
      const got = 2 + solve(u, v, (1 << u) | (1 << v));
      if (got > ans) ans = got;
    }
  }
  return ans;
};
