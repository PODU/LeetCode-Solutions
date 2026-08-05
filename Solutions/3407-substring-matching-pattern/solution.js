// p has exactly one '*'. Split into prefix (before '*') and suffix (after). p can match a substring
// of s iff prefix occurs in s and suffix occurs at or after the end of that prefix occurrence. Take
// the first prefix occurrence and search for the suffix from there. indexOf handles empty parts
/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var hasMatch = function (s, p) {
  const star = p.indexOf('*');
  const pre = p.slice(0, star), suf = p.slice(star + 1);
  const pi = s.indexOf(pre);
  if (pi < 0) return false;
  return s.indexOf(suf, pi + pre.length) >= 0;
};
