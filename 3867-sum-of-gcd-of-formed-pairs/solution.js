// O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var gcdSum = function (nums) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const n = nums.length;
  const p = new Array(n);
  let mx = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
    p[i] = gcd(nums[i], mx);
  }
  p.sort((a, b) => a - b);
  let ans = 0;
  for (let i = 0, j = n - 1; i < j; i++, j--) ans += gcd(p[i], p[j]);
  return ans;
};
