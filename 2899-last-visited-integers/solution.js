// direct simulation with a `seen` stack (front = latest) and consecutive -1 count. O(n^2) worst
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var lastVisitedIntegers = function (nums) {
  const seen = [];
  const ans = [];
  let k = 0;
  for (const x of nums) {
    if (x === -1) {
      k++;
      ans.push(k <= seen.length ? seen[k - 1] : -1);
    } else {
      seen.unshift(x);
      k = 0;
    }
  }
  return ans;
};
