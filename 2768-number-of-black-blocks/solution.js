/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} coordinates
 * @return {number[]}
 */
var countBlackBlocks = function (m, n, coordinates) {
  const cnt = new Map();
  for (const [x, y] of coordinates) {
    for (const dx of [0, -1])
      for (const dy of [0, -1]) {
        const bx = x + dx, by = y + dy;
        if (bx >= 0 && by >= 0 && bx <= m - 2 && by <= n - 2) {
          const key = bx * n + by;
          cnt.set(key, (cnt.get(key) || 0) + 1);
        }
      }
  }
  const arr = [0, 0, 0, 0, 0];
  for (const v of cnt.values()) arr[v]++;
  arr[0] = (m - 1) * (n - 1) - cnt.size;
  return arr;
};
