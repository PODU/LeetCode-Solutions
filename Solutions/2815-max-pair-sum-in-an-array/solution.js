// group. O(n * digits)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSum = function (nums) {
  const maxDigit = (x) => { let m = 0; while (x > 0) { const d = x % 10; if (d > m) m = d; x = Math.floor(x / 10); } return m; };
  const best = {};
  let ans = -1;
  for (const x of nums) {
    const d = maxDigit(x);
    if (best[d] !== undefined) ans = Math.max(ans, best[d] + x);
    if (best[d] === undefined || x > best[d]) best[d] = x;
  }
  return ans;
};
