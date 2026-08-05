// pick the k largest values; multipliers mul, mul-1, ... assigned to the
// largest values while >= 2 (rearrangement), remaining elements added as-is
// O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} mul
 * @return {number}
 */
var maxSum = function (nums, k, mul) {
  const a = [...nums].sort((x, y) => y - x);
  const q = Math.min(k, Math.max(0, mul - 1));
  let sum = 0;
  for (let j = 0; j < k; j++) {
    if (j < q) sum += a[j] * (mul - j);
    else sum += a[j];
  }
  return sum;
};
