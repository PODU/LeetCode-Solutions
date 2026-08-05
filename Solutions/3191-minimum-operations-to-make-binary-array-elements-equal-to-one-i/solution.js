// which needs two more elements to its right, else impossible. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const n = nums.length, a = nums.slice();
  let ops = 0;
  for (let i = 0; i < n; i++) {
    if (a[i] === 0) {
      if (i + 2 >= n) return -1;
      a[i] ^= 1; a[i + 1] ^= 1; a[i + 2] ^= 1; ops++;
    }
  }
  return ops;
};
