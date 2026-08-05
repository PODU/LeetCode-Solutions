// unique subsequence of that length). O(n)
/**
 * @param {string} s
 * @return {string}
 */
var largestEven = function (s) {
  const i = s.lastIndexOf('2');
  return i === -1 ? '' : s.slice(0, i + 1);
};
