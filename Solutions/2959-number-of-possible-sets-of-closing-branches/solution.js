// to it, and check all open pairs are within maxDistance. O(2^n * n^3)
/**
 * @param {number} n
 * @param {number} maxDistance
 * @param {number[][]} roads
 * @return {number}
 */
var numberOfSets = function (n, maxDistance, roads) {
  let count = 0;
  for (let mask = 0; mask < (1 << n); mask++) {
    const d = Array.from({ length: n }, () => new Array(n).fill(Infinity));
    for (let i = 0; i < n; i++) d[i][i] = 0;
    for (const [u, v, w] of roads) {
      if ((mask & (1 << u)) && (mask & (1 << v))) {
        if (w < d[u][v]) { d[u][v] = w; d[v][u] = w; }
      }
    }
    for (let k = 0; k < n; k++) {
      if (!(mask & (1 << k))) continue;
      for (let i = 0; i < n; i++) {
        if (!(mask & (1 << i)) || d[i][k] === Infinity) continue;
        for (let j = 0; j < n; j++) {
          if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
        }
      }
    }
    let ok = true;
    for (let i = 0; i < n && ok; i++) {
      if (!(mask & (1 << i))) continue;
      for (let j = i + 1; j < n; j++) {
        if ((mask & (1 << j)) && d[i][j] > maxDistance) { ok = false; break; }
      }
    }
    if (ok) count++;
  }
  return count;
};
