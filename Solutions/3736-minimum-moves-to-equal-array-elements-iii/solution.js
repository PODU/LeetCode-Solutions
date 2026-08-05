// increment-only: raise everything to the max. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function (nums) {
  const mx = Math.max(...nums);
  let ans = 0;
  for (const v of nums) ans += mx - v;
  return ans;
};
