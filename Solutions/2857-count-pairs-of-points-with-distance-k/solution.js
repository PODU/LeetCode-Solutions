// since k <= 100, split k = kx + ky; a matching earlier point has x' = x^kx and
/**
 * @param {number[][]} coordinates
 * @param {number} k
 * @return {number}
 */
var countPairs = function (coordinates, k) {
  const cnt = new Map();
  let ans = 0;
  for (const [x, y] of coordinates) {
    for (let kx = 0; kx <= k; kx++) {
      const ky = k - kx;
      const key = (x ^ kx) * 2000001 + (y ^ ky);
      ans += cnt.get(key) || 0;
    }
    const mine = x * 2000001 + y;
    cnt.set(mine, (cnt.get(mine) || 0) + 1);
  }
  return ans;
};
