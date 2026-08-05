/**
 * @param {function} isBadVersion
 * @return {function}
 */
var solution = function (isBadVersion) {
  /**
   * @param {integer} n Total number of versions
   * @return {integer} The first bad version
   */
  return function (n) {
    let lo = 1;
    let hi = n;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (isBadVersion(mid)) {
        hi = mid;
      } else {
        lo = mid + 1;
      }
    }
    return lo;
  };
};
