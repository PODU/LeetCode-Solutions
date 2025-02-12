// always take current max; it grows by 1 each pick. sum = k*m + k*(k-1)/2
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximizeSum = function (nums, k) {
  const m = Math.max(...nums);
  return k * m + (k * (k - 1)) / 2;
};
