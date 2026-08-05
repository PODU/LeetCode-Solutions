// n <= 50, so brute over every substring: extend end from each start, tracking the
// count of 0s and 1s; the substring is valid while min(count0, count1) <= k
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKConstraintSubstrings = function (s, k) {
  const n = s.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let c0 = 0, c1 = 0;
    for (let j = i; j < n; j++) {
      if (s[j] === '0') c0++; else c1++;
      if (Math.min(c0, c1) <= k) ans++;
    }
  }
  return ans;
};
