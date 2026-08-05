// with p = |a|, q = |b|, the set {|a-b|, |a+b|} always equals {|p-q|, p+q}, so min = |p-q| and max = p+q
// the second condition (p+q >= max(p,q)) is always true, and the first (|p-q| <= min(p,q)) reduces to
// max(p,q) <= 2*min(p,q). Sort the absolute values; for each right endpoint, the valid left partners form a
// sliding window where the largest value is at most twice the smallest. Count with two pointers. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var perfectPairs = function (nums) {
  const a = nums.map((x) => Math.abs(x)).sort((x, y) => x - y);
  const n = a.length;
  let lo = 0, count = 0;
  for (let j = 0; j < n; j++) {
    while (a[j] > 2 * a[lo]) lo++;
    count += j - lo;
  }
  return count;
};
