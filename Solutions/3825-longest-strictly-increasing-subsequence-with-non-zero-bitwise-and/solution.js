// AND non-zero <=> all chosen share some bit; per bit run patience LIS over
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function (nums) {
  const n = nums.length;
  let ans = 0;
  const tails = new Float64Array(n);
  for (let b = 0; b < 30; b++) {
    const mask = 1 << b;
    let len = 0;
    for (let i = 0; i < n; i++) {
      const v = nums[i];
      if (!(v & mask)) continue;
      // lower_bound for strictly increasing LIS
      let lo = 0, hi = len;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tails[mid] < v) lo = mid + 1; else hi = mid;
      }
      tails[lo] = v;
      if (lo === len) len++;
    }
    if (len > ans) ans = len;
  }
  return ans;
};
