/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
var selfDividingNumbers = function(left, right) {
  const result = [];
  for (let n = left; n <= right; n++) {
    let x = n;
    let ok = true;
    while (x > 0) {
      const d = x % 10;
      if (d === 0 || n % d !== 0) {
        ok = false;
        break;
      }
      x = Math.floor(x / 10);
    }
    if (ok) result.push(n);
  }
  return result;
};
