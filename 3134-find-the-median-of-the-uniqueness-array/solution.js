// the uniqueness array holds the distinct-count of every subarray. Binary search
// the median value m: countAtMost(m) (subarrays with <= m distinct, via a sliding
// window) is monotonic, so find the smallest m whose count reaches the lower
/**
 * @param {number[]} nums
 * @return {number}
 */
var medianOfUniquenessArray = function (nums) {
  const n = nums.length;
  const T = n * (n + 1) / 2;
  const need = Math.floor((T + 1) / 2);
  const atMost = (k) => {
    const cnt = new Map();
    let l = 0, res = 0, distinct = 0;
    for (let r = 0; r < n; r++) {
      cnt.set(nums[r], (cnt.get(nums[r]) || 0) + 1);
      if (cnt.get(nums[r]) === 1) distinct++;
      while (distinct > k) {
        const v = nums[l];
        cnt.set(v, cnt.get(v) - 1);
        if (cnt.get(v) === 0) distinct--;
        l++;
      }
      res += r - l + 1;
    }
    return res;
  };
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (atMost(mid) >= need) hi = mid; else lo = mid + 1;
  }
  return lo;
};
