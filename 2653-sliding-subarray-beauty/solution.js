/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var getSubarrayBeauty = function (nums, k, x) {
  const cnt = new Array(101).fill(0); // idx = val + 50
  const res = [];
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    cnt[nums[i] + 50]++;
    if (i >= k) cnt[nums[i - k] + 50]--;
    if (i >= k - 1) {
      let need = x, beauty = 0;
      for (let v = 0; v < 50; v++) { // only negatives (val < 0)
        need -= cnt[v];
        if (need <= 0) { beauty = v - 50; break; }
      }
      res.push(beauty);
    }
  }
  return res;
};
