// distinct-value sum only grows when the window extends, so two pointers
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minLength = function (nums, k) {
  const n = nums.length;
  const cnt = new Int32Array(100001);
  let sum = 0, l = 0, best = Infinity;
  for (let r = 0; r < n; r++) {
    const v = nums[r];
    if (cnt[v] === 0) sum += v;
    cnt[v]++;
    while (sum >= k) {
      if (r - l + 1 < best) best = r - l + 1;
      const w = nums[l];
      cnt[w]--;
      if (cnt[w] === 0) sum -= w;
      l++;
    }
  }
  return best === Infinity ? -1 : best;
};
