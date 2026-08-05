// swaps at distance 2 permute the even positions among themselves and the odd ones
// among themselves. So the sorted even/odd multisets must match. O(1)
/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var canBeEqual = function (s1, s2) {
  const key = (s, a, b) => [s[a], s[b]].sort().join('');
  return key(s1, 0, 2) === key(s2, 0, 2) && key(s1, 1, 3) === key(s2, 1, 3);
};
