// direct digit scan. O(digits)
/**
 * @param {number} n
 * @return {boolean}
 */
var checkGoodInteger = function (n) {
  let ds = 0, sq = 0;
  while (n > 0) {
    const d = n % 10;
    ds += d;
    sq += d * d;
    n = Math.floor(n / 10);
  }
  return sq - ds >= 50;
};
