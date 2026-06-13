// scan for smallest i with s[i] == s[n-1-i]. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function (s) {
  const n = s.length;
  for (let i = 0; i < n; i++) if (s[i] === s[n - 1 - i]) return i;
  return -1;
};
