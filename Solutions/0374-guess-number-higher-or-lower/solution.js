/**
 * @param {number} n
 * @return {number}
 */
var guessNumber = function(n) {
  let lo = 1;
  let hi = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const res = guess(mid);
    if (res === 0) return mid;
    if (res < 0) hi = mid - 1; // picked is lower
    else lo = mid + 1; // picked is higher
  }
  return -1;
};
