// alice first. If the string has at least one vowel Alice always wins; with no
// vowels she cannot move and loses. O(n)
/**
 * @param {string} s
 * @return {boolean}
 */
var doesAliceWin = function (s) {
  for (const c of s) if ('aeiou'.includes(c)) return true;
  return false;
};
