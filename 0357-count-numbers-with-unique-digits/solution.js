/**
 * @param {number} n
 * @return {number}
 */
var countNumbersWithUniqueDigits = function(n) {
  let total = 1; // f(0): the single number 0
  if (n === 0) return total;

  let uniqueForK = 9; // count of k-digit numbers with unique digits, k = 1
  let available = 9; // remaining digit choices after the leading digit
  const limit = Math.min(n, 10);

  for (let k = 1; k <= limit; k++) {
    total += uniqueForK;
    uniqueForK *= available;
    available--;
  }

  return total;
};
