/**
 * @param {number} n
 * @return {number}
 */
var findNthDigit = function(n) {
  let digits = 1; // current block's number length
  let count = 9; // how many numbers in this block
  let start = 1; // first number in this block

  while (n > digits * count) {
    n -= digits * count;
    digits++;
    count *= 10;
    start *= 10;
  }

  const number = start + Math.floor((n - 1) / digits);
  const indexInNumber = (n - 1) % digits;
  return Number(String(number)[indexInNumber]);
};
