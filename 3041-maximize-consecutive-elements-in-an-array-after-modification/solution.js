// integers ending at value v. Processing x (asc): using x as x+1 extends a run
// dp[x]=dp[x-1]+1. Read both from the old map before writing. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSelectedElements = function (nums) {
  nums.sort((a, b) => a - b);
  const dp = new Map();
  let ans = 0;
  for (const x of nums) {
    const asPlus1 = (dp.get(x) || 0) + 1; // x -> x+1
    const asX = (dp.get(x - 1) || 0) + 1; // x stays
    dp.set(x + 1, asPlus1);
    dp.set(x, asX);
    if (asPlus1 > ans) ans = asPlus1;
    if (asX > ans) ans = asX;
  }
  return ans;
};
