// m cheapest per-element costs sum <= k, where cost(x) = minimal y >= x with
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var maximumAND = function (nums, k, m) {
  const n = nums.length;
  // minimal y >= x with (y & T) == T
  const minSuper = (x, T) => {
    if ((x & T) === T) return x;
    let best = Infinity;
    for (let b = 0; b <= 31; b++) {
      if (x & (1 << b)) continue;
      const above = b === 31 ? 0 : (x >>> (b + 1)) << (b + 1);
      const y = (above + (1 << b)) | (T & ((1 << b) - 1));
      if (y >= x && (y & T) === T && y < best) best = y;
    }
    return best;
  };
  const costs = new Float64Array(n);
  const feasible = T => {
    for (let i = 0; i < n; i++) costs[i] = minSuper(nums[i], T) - nums[i];
    const arr = costs.slice().sort();
    let s = 0;
    for (let i = 0; i < m; i++) {
      s += arr[i];
      if (s > k) return false;
    }
    return s <= k;
  };
  let T = 0;
  for (let b = 31; b >= 0; b--) {
    const cand = T | (1 << b);
    if (cand > 0 && feasible(cand)) T = cand;
  }
  return T;
};
