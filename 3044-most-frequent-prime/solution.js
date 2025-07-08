// prime (ties broken by the largest value), or -1. O(m*n*max(m,n)*sqrt(V))
/**
 * @param {number[][]} mat
 * @return {number}
 */
var mostFrequentPrime = function (mat) {
  const m = mat.length, n = mat[0].length;
  const dirs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const isPrime = (x) => {
    if (x < 2) return false;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return true;
  };
  const cnt = new Map();
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    for (const [di, dj] of dirs) {
      let v = 0, r = i, c = j, len = 0;
      while (r >= 0 && r < m && c >= 0 && c < n) {
        v = v * 10 + mat[r][c]; len++;
        if (len >= 2 && isPrime(v)) cnt.set(v, (cnt.get(v) || 0) + 1);
        r += di; c += dj;
      }
    }
  }
  let best = -1, bf = 0;
  for (const [v, f] of cnt) if (f > bf || (f === bf && v > best)) { bf = f; best = v; }
  return best;
};
