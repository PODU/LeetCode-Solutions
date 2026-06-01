// drop vowels from the end. O(n)
/**
 * @param {string} s
 * @return {string}
 */
var trimTrailingVowels = function (s) {
  let e = s.length;
  while (e > 0 && 'aeiou'.includes(s[e - 1])) e--;
  return s.slice(0, e);
};
