// valid region compute floor(sum/9) and add it to all 9 cells (accumulate sum of
// region-averages + count). result cell = floor(accum/count), or original image
/**
 * @param {number[][]} image
 * @param {number} threshold
 * @return {number[][]}
 */
var resultGrid = function (image, threshold) {
  const m = image.length, n = image[0].length;
  const acc = Array.from({ length: m }, () => new Float64Array(n));
  const cnt = Array.from({ length: m }, () => new Int32Array(n));
  const ok = (i, j) => {
    for (let r = i; r < i + 3; r++) for (let c = j; c < j + 2; c++)
      if (Math.abs(image[r][c] - image[r][c + 1]) > threshold) return false;
    for (let r = i; r < i + 2; r++) for (let c = j; c < j + 3; c++)
      if (Math.abs(image[r][c] - image[r + 1][c]) > threshold) return false;
    return true;
  };
  for (let i = 0; i + 3 <= m; i++) {
    for (let j = 0; j + 3 <= n; j++) {
      if (!ok(i, j)) continue;
      let sum = 0;
      for (let r = i; r < i + 3; r++) for (let c = j; c < j + 3; c++) sum += image[r][c];
      const avg = Math.floor(sum / 9);
      for (let r = i; r < i + 3; r++) for (let c = j; c < j + 3; c++) { acc[r][c] += avg; cnt[r][c]++; }
    }
  }
  const res = Array.from({ length: m }, () => new Array(n));
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++)
    res[i][j] = cnt[i][j] ? Math.floor(acc[i][j] / cnt[i][j]) : image[i][j];
  return res;
};
