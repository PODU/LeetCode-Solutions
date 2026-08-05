/**
 * @param {number[][]} img
 * @return {number[][]}
 */
var imageSmoother = function(img) {
  const m = img.length;
  const n = img[0].length;
  const result = Array.from({ length: m }, () => new Array(n));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let sum = 0;
      let cnt = 0;
      for (let di = -1; di <= 1; di++) {
        for (let dj = -1; dj <= 1; dj++) {
          const ni = i + di;
          const nj = j + dj;
          if (ni >= 0 && ni < m && nj >= 0 && nj < n) {
            sum += img[ni][nj];
            cnt++;
          }
        }
      }
      result[i][j] = Math.floor(sum / cnt);
    }
  }
  return result;
};
