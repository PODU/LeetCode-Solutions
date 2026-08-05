/**
 * @param {number[]} bits
 * @return {boolean}
 */
// characters decode as either "0" (1 bit) or "10"/"11" (2 bits)
var isOneBitCharacter = function (bits) {
  var n = bits.length;
  var i = 0;
  while (i < n - 1) {
    i += bits[i] === 1 ? 2 : 1;
  }
  return i === n - 1;
};
