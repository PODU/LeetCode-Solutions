/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
var evenSumSubgraphs = function (nums, edges) {
  const n = nums.length;
  const adj = new Int32Array(n);
  for (const [u, v] of edges) {
    adj[u] |= 1 << v;
    adj[v] |= 1 << u;
  }
  let ans = 0;
  for (let mask = 1; mask < (1 << n); mask++) {
    let sum = 0;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) sum += nums[i];
    if (sum % 2 !== 0) continue;
    const start = mask & -mask;
    let vis = start;
    for (;;) {
      let nxt = vis;
      let t = vis;
      while (t) {
        const b = t & -t;
        const i = Math.log2(b) | 0;
        nxt |= adj[i] & mask;
        t ^= b;
      }
      if (nxt === vis) break;
      vis = nxt;
    }
    if (vis === mask) ans++;
  }
  return ans;
};
