// the operation flips two adjacent signs. To make everything equal to a target T, greedily sweep left to
// one and is the minimum-cost way). The number of flips is forced; it succeeds iff the final element also
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canMakeEqual = function (nums, k) {
  const n = nums.length;
  const tryTarget = (T) => {
    const a = Int8Array.from(nums);
    let ops = 0;
    for (let i = 0; i < n - 1; i++) {
      if (a[i] !== T) { a[i] = -a[i]; a[i + 1] = -a[i + 1]; ops++; if (ops > k) return false; }
    }
    return a[n - 1] === T && ops <= k;
  };
  return tryTarget(1) || tryTarget(-1);
};
