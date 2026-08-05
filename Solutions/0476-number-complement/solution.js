/**
 * @param {number} num
 * @return {number}
 */
// the complement flips every bit within the number's own bit length
var findComplement = function(num) {
  const bits = Math.floor(Math.log2(num)) + 1;
  const mask = Math.pow(2, bits) - 1;
  return num ^ mask;
};
