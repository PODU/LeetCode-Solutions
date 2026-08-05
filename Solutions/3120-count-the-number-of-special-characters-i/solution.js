/**
 * @param {string} word
 * @return {number}
 */
var numberOfSpecialChars = function (word) {
  const low = new Set(), up = new Set();
  for (const c of word) {
    if (c >= 'a' && c <= 'z') low.add(c);
    else up.add(c.toLowerCase());
  }
  let cnt = 0;
  for (const c of low) if (up.has(c)) cnt++;
  return cnt;
};
