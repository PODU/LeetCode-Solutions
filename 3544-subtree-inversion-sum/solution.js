// inverting a node flips the sign of its whole subtree, and two inverted nodes in ancestor/descendant
// relation must be >= k apart. Tree DP where a node is processed with the sign it currently carries from
// inverted ancestors (s = +/-1) and d = distance (capped at k) since the last inverted ancestor; a node
// may be inverted only when d == k (i.e. >= k). dp(u, s, d) = best subtree sum. Not inverting: add
// s*nums[u] and recurse into children with the same sign and min(d+1, k). Inverting (if allowed): add
// -s*nums[u] and recurse into children with flipped sign and d reset to 1. Iterative post-order to avoid
// deep recursion. O(n * 2 * (k+1))
/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subtreeInversionSum = function (edges, nums, k) {
  const n = nums.length;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * (n - 1));
  const to = new Int32Array(2 * (n - 1));
  let ec = 0;
  const add = (u, v) => { to[ec] = v; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [u, v] of edges) { add(u, v); add(v, u); }

  const par = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  const childHead = new Int32Array(n).fill(-1); // linked list of children per node
  const childNxt = new Int32Array(n).fill(-1);
  // BFS from 0
  let qh = 0, qt = 0;
  order[qt++] = 0; par[0] = 0;
  const seen = new Uint8Array(n); seen[0] = 1;
  while (qh < qt) {
    const u = order[qh++];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) { seen[v] = 1; par[v] = u; childNxt[v] = childHead[u]; childHead[u] = v; order[qt++] = v; }
    }
  }

  const W = k + 1;
  const stride = 2 * W;
  const dp = new Float64Array(n * stride);
  const idx = (u, si, d) => u * stride + si * W + d;
  const csum0 = new Float64Array(W), csum1 = new Float64Array(W);

  for (let oi = n - 1; oi >= 0; oi--) {
    const u = order[oi];
    csum0.fill(0); csum1.fill(0);
    for (let c = childHead[u]; c !== -1; c = childNxt[c]) {
      const b0 = idx(c, 0, 0), b1 = idx(c, 1, 0);
      for (let d = 0; d < W; d++) { csum0[d] += dp[b0 + d]; csum1[d] += dp[b1 + d]; }
    }
    const val = nums[u];
    for (let si = 0; si < 2; si++) {
      const s = si === 0 ? val : -val; // s * nums[u]
      const same = si === 0 ? csum0 : csum1;
      const flip = si === 0 ? csum1 : csum0;
      const base = idx(u, si, 0);
      for (let d = 0; d < W; d++) {
        const dchild = d + 1 < W ? d + 1 : k;
        let best = s + same[dchild]; // do not invert
        if (d === k) { // invert allowed (distance >= k)
          const inv = -s + flip[1];
          if (inv > best) best = inv;
        }
        dp[base + d] = best;
      }
    }
  }
  return dp[idx(0, 0, k)];
};
