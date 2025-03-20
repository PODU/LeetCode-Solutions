// each good subarray holds exactly one 1. Between consecutive 1s at distance g
/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfGoodSubarraySplits = function (nums) {
  const MOD = 1000000007n;
  const ones = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] === 1) ones.push(i);
  if (ones.length === 0) return 0;
  let res = 1n;
  for (let i = 1; i < ones.length; i++) {
    res = (res * BigInt(ones[i] - ones[i - 1])) % MOD;
  }
  return Number(res);
};
