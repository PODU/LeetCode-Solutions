// walk prefixes tracking distinct count; compare with length % 3. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var residuePrefixes = function (s) {
  const seen = new Set();
  let ans = 0;
  for (let i = 0; i < s.length; i++) {
    seen.add(s[i]);
    if (seen.size === (i + 1) % 3) ans++;
  }
  return ans;
};
