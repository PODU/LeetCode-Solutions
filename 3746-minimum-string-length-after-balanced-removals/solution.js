// removals preserve #a - #b; while both letters remain an adjacent mixed
// pair exists, so the difference is achievable. Answer = |#a - #b|. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var minLengthAfterRemovals = function (s) {
  let d = 0;
  for (let i = 0; i < s.length; i++) d += s[i] === 'a' ? 1 : -1;
  return Math.abs(d);
};
