// map each boundary point to a perimeter coordinate and sort. Binary search the answer D. For a fixed
// D, nj[i] = first later point (within one loop) that is >= D (Manhattan) from point i, found by a
// monotone two-pointer. check(D): from each anchor take the greedy consecutive chain of k points
// (each >= D from the previous via nj), then VERIFY the chosen k are pairwise >= D and the wrap-around
// if some anchor yields a fully valid k-set. O(n*k^2) per check, ~31 checks
/**
 * @param {number} side
 * @param {number[][]} points
 * @param {number} k
 * @return {number}
 */
var maxDistance = function (side, points, k) {
  const perim = (x, y) => {
    if (y === 0) return x;
    if (x === side) return side + y;
    if (y === side) return 2 * side + (side - x);
    return 3 * side + (side - y);
  };
  const P = points.map(([x, y]) => [x, y, perim(x, y)]).sort((a, b) => a[2] - b[2]);
  const n = P.length;
  const X = new Float64Array(3 * n), Y = new Float64Array(3 * n);
  for (let i = 0; i < 3 * n; i++) { X[i] = P[i % n][0]; Y[i] = P[i % n][1]; }
  const man = (i, j) => Math.abs(X[i] - X[j]) + Math.abs(Y[i] - Y[j]);
  const nj = new Int32Array(2 * n);
  const chain = new Int32Array(k);

  const check = (D) => {
    let j = 1;
    for (let i = 0; i < 2 * n; i++) {
      if (j <= i) j = i + 1;
      while (j < i + n && man(i, j) < D) j++;
      nj[i] = j;
    }
    for (let a = 0; a < n; a++) {
      chain[0] = a; let pos = a, ok = true;
      for (let s = 1; s < k; s++) {
        pos = nj[pos];
        if (pos >= a + n) { ok = false; break; }
        chain[s] = pos;
      }
      if (!ok) continue;
      let good = man(chain[k - 1], a + n) >= D; // wrap
      for (let i = 0; i < k && good; i++)
        for (let t = i + 1; t < k; t++) { if (man(chain[i], chain[t]) < D) { good = false; break; } }
      if (good) return true;
    }
    return false;
  };

  let lo = 0, hi = 2 * side;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo + 1) / 2);
    if (check(mid)) lo = mid; else hi = mid - 1;
  }
  return lo;
};
