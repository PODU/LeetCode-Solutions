// starting at stair 1: a down move (-1, never twice in a row, never from 0) or an
// up move (+2^jump, jump increments each use). After m up moves the total climb is
// 2^m - 1, so position = 2^m - (#downs); reaching k needs d = 2^m - k downs. The d
// downs occupy distinct gaps among the m up moves (no two adjacent), giving
// C(m+1, d) arrangements. Sum over valid m. O(32^2)
/**
 * @param {number} k
 * @return {number}
 */
var waysToReachStair = function (k) {
  const C = (n, r) => {
    if (r < 0 || r > n) return 0;
    r = Math.min(r, n - r);
    let res = 1;
    for (let i = 0; i < r; i++) res = res * (n - i) / (i + 1);
    return Math.round(res);
  };
  let ans = 0;
  for (let m = 0; m <= 32; m++) {
    const d = (2 ** m) - k;
    if (d < 0 || d > m + 1) continue;
    ans += C(m + 1, d);
  }
  return ans;
};
