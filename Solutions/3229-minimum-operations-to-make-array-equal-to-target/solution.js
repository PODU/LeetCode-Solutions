// each operation adds +1 or -1 to a contiguous subarray. Work on the difference
// d[i] = target[i] - nums[i]; the answer is |d[0]| plus, for each i, the extra
// coverage needed: when d[i] and d[i-1] share a sign, only max(0, |d[i]|-|d[i-1]|)
/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minimumOperations = function (nums, target) {
  const n = nums.length;
  const d = nums.map((x, i) => target[i] - x);
  let ans = Math.abs(d[0]);
  for (let i = 1; i < n; i++) {
    const a = d[i], b = d[i - 1];
    if ((a >= 0 && b >= 0) || (a <= 0 && b <= 0)) ans += Math.max(0, Math.abs(a) - Math.abs(b));
    else ans += Math.abs(a);
  }
  return ans;
};
