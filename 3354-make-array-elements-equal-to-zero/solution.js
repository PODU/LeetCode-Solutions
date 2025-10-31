// starting at a zero index and bouncing off positive cells (decrementing and reversing), the run
// with left = sum of nums[0..i-1] and right = sum of nums[i+1..], both directions work when
/**
 * @param {number[]} nums
 * @return {number}
 */
var countValidSelections = function (nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  let left = 0, ans = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) {
      const right = total - left;
      if (left === right) ans += 2;
      else if (Math.abs(left - right) === 1) ans += 1;
    } else {
      left += nums[i];
    }
  }
  return ans;
};
