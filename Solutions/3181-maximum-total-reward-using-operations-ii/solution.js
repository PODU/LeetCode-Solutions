// for each distinct value v (ascending) any achievable x < v can reach x+v, i.e.
// dp |= (dp & ((1<<v)-1)) << v. Answer is the index of the highest set bit
/**
 * @param {number[]} rewardValues
 * @return {number}
 */
var maxTotalReward = function (rewardValues) {
  const vals = [...new Set(rewardValues)].sort((a, b) => a - b);
  let dp = 1n;
  for (const v of vals) {
    const mask = (1n << BigInt(v)) - 1n;
    dp |= (dp & mask) << BigInt(v);
  }
  return dp.toString(2).length - 1;
};
