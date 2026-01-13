// counted if it is covered horizontally (in H order) and vertically (in V order). O(m*n)
/**
 * @param {character[][]} grid
 * @param {string} pattern
 * @return {number}
 */
var countCells = function (grid, pattern) {
  const m = grid.length, n = grid[0].length, total = m * n, L = pattern.length;
  // linear texts
  const H = new Uint8Array(total), V = new Uint8Array(total);
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    const ch = grid[r][c].charCodeAt(0);
    H[r * n + c] = ch; // row-major
    V[c * m + r] = ch; // column-major
  }
  const pat = new Uint8Array(L);
  for (let i = 0; i < L; i++) pat[i] = pattern.charCodeAt(i);
  const fail = new Int32Array(L);
  for (let i = 1, k = 0; i < L; i++) {
    while (k > 0 && pat[i] !== pat[k]) k = fail[k - 1];
    if (pat[i] === pat[k]) k++;
    fail[i] = k;
  }
  const cover = (text) => {
    const diff = new Int32Array(total + 1);
    if (L <= total) {
      for (let i = 0, k = 0; i < total; i++) {
        while (k > 0 && text[i] !== pat[k]) k = fail[k - 1];
        if (text[i] === pat[k]) k++;
        if (k === L) { const s = i - L + 1; diff[s]++; diff[s + L]--; k = fail[k - 1]; }
      }
    }
    const cov = new Uint8Array(total);
    let run = 0;
    for (let i = 0; i < total; i++) { run += diff[i]; cov[i] = run > 0 ? 1 : 0; }
    return cov;
  };
  const hCov = cover(H), vCov = cover(V);
  let count = 0;
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    if (hCov[r * n + c] && vCov[c * m + r]) count++;
  }
  return count;
};
