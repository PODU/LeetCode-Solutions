// each distinct character can be reduced to a single occurrence => answer is the
// number of distinct characters. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var minimizedStringLength = function (s) {
  return new Set(s).size;
};
