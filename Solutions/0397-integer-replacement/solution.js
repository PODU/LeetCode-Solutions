/**
 * @param {number} n
 * @return {number}
 */
var integerReplacement = function(n) {
  var x = BigInt(n);
  var one = 1n;
  var count = 0;

  while (x !== one) {
    if ((x & one) === 0n) {
      x >>= one;
    } else if (x === 3n || (x & 3n) === one) {
      x -= one;
    } else {
      x += one;
    }
    count++;
  }

  return count;
};
