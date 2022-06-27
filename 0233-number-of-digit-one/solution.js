/**
 * @param {number} n
 * @return {number}
 */
var countDigitOne = function(n) {
  let count = 0;
  for (let i = 1; i <= n; i *= 10) {
    const high = Math.floor(n / (i * 10));
    const cur = Math.floor(n / i) % 10;
    const low = n % i;
    if (cur === 0) {
      count += high * i;
    } else if (cur === 1) {
      count += high * i + low + 1;
    } else {
      count += high * i + i;
    }
  }
  return count;
};
