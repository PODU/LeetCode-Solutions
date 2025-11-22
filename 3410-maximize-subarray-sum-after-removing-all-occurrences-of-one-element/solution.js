// removing every occurrence of a value x is only useful when x < 0: it is equivalent to replacing
// those positions with 0 (a 0 contributes nothing and lets a subarray bridge the gap, exactly like
// distinct negative value v (not covering the whole array), the max-subarray sum with v's positions
// set to 0. A segment tree of max-subarray (total / prefix / suffix / best) supports point updates;
// removal result is trusted only when > 0 (a spurious lone-zero subarray of value 0 is not a real
// non-empty subarray); the all-negative case is covered by the plain max-subarray. Tree size is the
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarraySum = function (nums) {
  const n = nums.length;
  const NEG = -Infinity;
  let size = 1; while (size < n) size <<= 1;
  const tot = new Float64Array(2 * size);
  const pre = new Float64Array(2 * size).fill(NEG);
  const suf = new Float64Array(2 * size).fill(NEG);
  const best = new Float64Array(2 * size).fill(NEG);
  const setLeaf = (x, val) => { tot[x] = val; pre[x] = val; suf[x] = val; best[x] = val; };
  for (let i = 0; i < n; i++) setLeaf(size + i, nums[i]);
  const pull = (x) => {
    const l = 2 * x, r = 2 * x + 1;
    tot[x] = tot[l] + tot[r];
    pre[x] = Math.max(pre[l], tot[l] + pre[r]);
    suf[x] = Math.max(suf[r], tot[r] + suf[l]);
    best[x] = Math.max(best[l], best[r], suf[l] + pre[r]);
  };
  for (let x = size - 1; x >= 1; x--) pull(x);
  const update = (i, val) => { let x = size + i; setLeaf(x, val); x >>= 1; while (x >= 1) { pull(x); x >>= 1; } };

  let ans = best[1];
  const posByVal = new Map();
  for (let i = 0; i < n; i++) { const v = nums[i]; if (!posByVal.has(v)) posByVal.set(v, []); posByVal.get(v).push(i); }
  for (const [v, pos] of posByVal) {
    if (v >= 0 || pos.length === n) continue;
    for (const p of pos) update(p, 0);
    const res = best[1];
    if (res > 0 && res > ans) ans = res;
    for (const p of pos) update(p, nums[p]);
  }
  return ans;
};
