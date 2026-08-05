// count each value's frequency; for values whose frequency is divisible by k, add value*frequency (each occurrence
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumDivisibleByK = function (nums, k) {
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  let sum = 0;
  for (const [v, f] of freq) if (f % k === 0) sum += v * f;
  return sum;
};
