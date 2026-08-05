// uppercase letters. n <= 1000 so n^3 <= 1e9 fits comfortably in a double; toString(16)/toString(36)
// handle the conversions directly
/**
 * @param {number} n
 * @return {string}
 */
var concatHex36 = function (n) {
  const hex = (n * n).toString(16).toUpperCase();
  const hex36 = (n * n * n).toString(36).toUpperCase();
  return hex + hex36;
};
