// deletions let us keep any subset, then the whole thing is the subarray, so we just pick distinct
// values maximizing sum: take every distinct positive value. If none are positive, take the single
// largest value
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSum = function (nums) {
  const set = new Set(nums);
  let sum = 0, hasPos = false, mx = -Infinity;
  for (const v of set) {
    if (v > mx) mx = v;
    if (v > 0) { sum += v; hasPos = true; }
  }
  return hasPos ? sum : mx;
};
