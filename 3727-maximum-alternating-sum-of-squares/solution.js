// sort squares desc. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAlternatingSum = function (nums) {
  const sq = nums.map(x => x * x).sort((a, b) => b - a);
  const plus = Math.ceil(sq.length / 2);
  let ans = 0;
  for (let i = 0; i < sq.length; i++) ans += i < plus ? sq[i] : -sq[i];
  return ans;
};
