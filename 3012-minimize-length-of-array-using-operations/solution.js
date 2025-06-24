// of m) the answer is ceil(count(m)/2). O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumArrayLength = function (nums) {
  let m = Infinity;
  for (const v of nums) if (v < m) m = v;
  let cnt = 0;
  for (const v of nums) {
    if (v % m !== 0) return 1;
    if (v === m) cnt++;
  }
  return Math.ceil(cnt / 2);
};
