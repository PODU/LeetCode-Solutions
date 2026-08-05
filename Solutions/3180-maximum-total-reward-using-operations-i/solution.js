// A value v may be added to the running total x only while x < v. Track the set
// any achievable x < v can reach x+v. Answer is the highest set bit. O(sum(v)/64)
/**
 * @param {number[]} rewardValues
 * @return {number}
 */
var maxTotalReward = function (rewardValues) {
  const vals = [...new Set(rewardValues)].sort((a, b) => a - b);
  let dp = 1n; // total 0 achievable
  for (const v of vals) {
    const mask = (1n << BigInt(v)) - 1n; // bits 0..v-1 (x < v)
    dp |= (dp & mask) << BigInt(v);
  }
  return dp.toString(2).length - 1;
};
