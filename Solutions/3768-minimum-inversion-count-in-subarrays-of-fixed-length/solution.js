// sliding window over a BIT of compressed values: removing the leftmost x
// drops (#window elements < x); adding z on the right adds (#window
// elements > z). O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minInversionCount = function (nums, k) {
  const n = nums.length;
  if (k <= 1) return 0;
  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const rank = new Map();
  for (let i = 0; i < sorted.length; i++) rank.set(sorted[i], i + 1); // 1-based
  const M = sorted.length;
  const bit = new Int32Array(M + 1);
  const add = (i, d) => { for (; i <= M; i += i & -i) bit[i] += d; };
  const qry = i => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
  let inv = 0, size = 0;
  // build first window
  for (let i = 0; i < k; i++) {
    const r = rank.get(nums[i]);
    inv += size - qry(r); // existing elements greater than nums[i]
    add(r, 1);
    size++;
  }
  let best = inv;
  for (let l = 0; l + k < n; l++) {
    const rl = rank.get(nums[l]);
    inv -= qry(rl - 1); // elements < nums[l] still in window
    add(rl, -1);
    size--;
    const rz = rank.get(nums[l + k]);
    inv += size - qry(rz); // elements > new value
    add(rz, 1);
    size++;
    if (inv < best) best = inv;
  }
  return best;
};
