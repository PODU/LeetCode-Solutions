// every 1 to the left of a 0-block crosses that block exactly once, so the
/**
 * @param {string} s
 * @return {number}
 */
var maxOperations = function (s) {
  const n = s.length;
  let ones = 0, ans = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === '1') ones++;
    else if (i === n - 1 || s[i + 1] === '1') ans += ones;
  }
  return ans;
};
