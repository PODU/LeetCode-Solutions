// k <= 4: small family of constructions (corridor = 1 path, 2x2 bubble = 2,
// 2x3/3x2 block = 3, 2x4/4x2 block = 4, double diamond = 4 for 3x3), each
/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
var createGrid = function (m, n, k) {
  const count = (g) => {
    const dp = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        if (g[i][j] === '#') continue;
        if (i === 0 && j === 0) { dp[i][j] = 1; continue; }
        dp[i][j] = (i ? dp[i - 1][j] : 0) + (j ? dp[i][j - 1] : 0);
      }
    }
    return g[0][0] === '#' ? 0 : dp[m - 1][n - 1];
  };
  const mk = (cells) => {
    const g = Array.from({ length: m }, () => new Array(n).fill('#'));
    for (const key of cells) {
      const [i, j] = key.split(',').map(Number);
      g[i][j] = '.';
    }
    return g;
  };
  const cands = [];
  {
    const c = new Set();
    for (let j = 0; j < n; j++) c.add('0,' + j);
    for (let i = 0; i < m; i++) c.add(i + ',' + (n - 1));
    cands.push(mk(c));
  }
  if (m >= 2 && n >= 2) {
    const c = new Set(['0,0', '0,1', '1,0', '1,1']);
    for (let j = 1; j < n; j++) c.add('1,' + j);
    for (let i = 1; i < m; i++) c.add(i + ',' + (n - 1));
    cands.push(mk(c));
  }
  if (m >= 2 && n >= 3) {
    const c = new Set();
    for (let j = 0; j < 3; j++) { c.add('0,' + j); c.add('1,' + j); }
    for (let j = 2; j < n; j++) c.add('1,' + j);
    for (let i = 1; i < m; i++) c.add(i + ',' + (n - 1));
    cands.push(mk(c));
  }
  if (m >= 3 && n >= 2) {
    // 3x2 open block: 3 paths
    const c = new Set();
    for (let i = 0; i < 3; i++) { c.add(i + ',0'); c.add(i + ',1'); }
    for (let j = 1; j < n; j++) c.add('2,' + j);
    for (let i = 2; i < m; i++) c.add(i + ',' + (n - 1));
    cands.push(mk(c));
  }
  if (m >= 2 && n >= 4) {
    // 2x4 open block: 4 paths
    const c = new Set();
    for (let j = 0; j < 4; j++) { c.add('0,' + j); c.add('1,' + j); }
    for (let j = 3; j < n; j++) c.add('1,' + j);
    for (let i = 1; i < m; i++) c.add(i + ',' + (n - 1));
    cands.push(mk(c));
  }
  if (m >= 4 && n >= 2) {
    const c = new Set();
    for (let i = 0; i < 4; i++) { c.add(i + ',0'); c.add(i + ',1'); }
    for (let j = 1; j < n; j++) c.add('3,' + j);
    for (let i = 3; i < m; i++) c.add(i + ',' + (n - 1));
    cands.push(mk(c));
  }
  if (m >= 3 && n >= 3) {
    // two chained 2x2 bubbles sharing (1,1): 4 paths, fits 3x3
    const c = new Set(['0,0', '0,1', '1,0', '1,1', '1,2', '2,1', '2,2']);
    for (let j = 2; j < n; j++) c.add('2,' + j);
    for (let i = 2; i < m; i++) c.add(i + ',' + (n - 1));
    cands.push(mk(c));
  }
  for (const g of cands) {
    if (count(g) === k) return g.map((r) => r.join(''));
  }
  return [];
};
