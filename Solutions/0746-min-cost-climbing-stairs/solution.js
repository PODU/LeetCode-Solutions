/**
 * @param {number[]} cost
 * @return {number}
 */
// DP with two rolling variables holding the min cost to reach the previous two steps
var minCostClimbingStairs = function (cost) {
  let prev2 = 0; // min cost to reach step i-2
  let prev1 = 0; // min cost to reach step i-1
  for (let i = 2; i <= cost.length; i++) {
    const cur = Math.min(prev1 + cost[i - 1], prev2 + cost[i - 2]);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
};
