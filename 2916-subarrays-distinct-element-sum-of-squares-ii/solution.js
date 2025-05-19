// on +v over a range, sq += 2v*sum + v^2*len; sum += v*len. Add tree's total sq
// to the answer each step, all mod 1e9+7. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var sumCounts = function (nums) {
  const MOD = 1000000007;
  const n = nums.length;
  const size = 4 * n;
  const sum = new Float64Array(size);
  const sq = new Float64Array(size);
  const lazy = new Float64Array(size);
  const len = new Int32Array(size);
  const build = (node, l, r) => {
    len[node] = r - l + 1;
    if (l === r) return;
    const mid = (l + r) >> 1;
    build(2 * node, l, mid);
    build(2 * node + 1, mid + 1, r);
  };
  build(1, 0, n - 1);
  const applyAdd = (node, v) => {
    sq[node] = (sq[node] + 2 * v * sum[node] % MOD + v * v % MOD * len[node]) % MOD;
    sum[node] = (sum[node] + v * len[node]) % MOD;
    lazy[node] = (lazy[node] + v) % MOD;
  };
  const push = (node) => {
    if (lazy[node]) {
      applyAdd(2 * node, lazy[node]);
      applyAdd(2 * node + 1, lazy[node]);
      lazy[node] = 0;
    }
  };
  const update = (node, l, r, ql, qr) => {
    if (qr < l || r < ql) return;
    if (ql <= l && r <= qr) { applyAdd(node, 1); return; }
    push(node);
    const mid = (l + r) >> 1;
    update(2 * node, l, mid, ql, qr);
    update(2 * node + 1, mid + 1, r, ql, qr);
    sum[node] = (sum[2 * node] + sum[2 * node + 1]) % MOD;
    sq[node] = (sq[2 * node] + sq[2 * node + 1]) % MOD;
  };
  const last = new Map();
  let ans = 0;
  for (let r = 0; r < n; r++) {
    const from = (last.get(nums[r]) ?? -1) + 1;
    update(1, 0, n - 1, from, r);
    last.set(nums[r], r);
    ans = (ans + sq[1]) % MOD;
  }
  return ans;
};
