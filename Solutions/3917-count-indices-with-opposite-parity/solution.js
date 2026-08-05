// suffix counts of even/odd. O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var countOppositeParity = function (nums) {
  const n = nums.length;
  const ans = new Array(n);
  let even = 0, odd = 0;
  for (let i = n - 1; i >= 0; i--) {
    ans[i] = nums[i] % 2 === 0 ? odd : even;
    if (nums[i] % 2 === 0) even++; else odd++;
  }
  return ans;
};
