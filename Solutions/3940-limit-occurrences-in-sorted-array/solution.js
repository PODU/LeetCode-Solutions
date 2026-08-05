// sorted input: keep element unless the k-th previous kept value equals it. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var limitOccurrences = function (nums, k) {
  const res = [];
  for (const v of nums) {
    const m = res.length;
    if (m < k || res[m - k] !== v) res.push(v);
  }
  return res;
};
