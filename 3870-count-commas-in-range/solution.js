// A d-digit number has floor((d-1)/3) commas; sum per digit-length. O(16)
/**
 * @param {number} n
 * @return {number}
 */
var countCommas = function (n) {
  let ans = 0;
  let lo = 1;
  for (let d = 1; lo <= n; d++) {
    const hi = Math.min(n, lo * 10 - 1);
    ans += (hi - lo + 1) * Math.floor((d - 1) / 3);
    lo *= 10;
  }
  return ans;
};
