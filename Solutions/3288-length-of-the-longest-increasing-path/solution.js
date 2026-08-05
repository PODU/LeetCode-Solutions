// the longest increasing path (strictly increasing in both x and y) through point p equals
// (longest chain ending at p) + (longest chain starting at p) - 1. Compute both with an
// LIS-style Fenwick over compressed y:
// fEnd[p]  = 1 + max fEnd over points with x < px and y < py
// process points grouped by equal x (querying the whole group before inserting it) so that
/**
 * @param {number[][]} coordinates
 * @param {number} k
 * @return {number}
 */
var maxPathLength = function (coordinates, k) {
  const n = coordinates.length;
  const ys = Array.from(new Set(coordinates.map(c => c[1]))).sort((a, b) => a - b);
  const yRank = new Map();
  for (let i = 0; i < ys.length; i++) yRank.set(ys[i], i + 1); // 1-indexed
  const Y = ys.length;

  const bit = new Int32Array(Y + 2);
  const updMax = (i, v) => { for (; i <= Y; i += i & -i) if (v > bit[i]) bit[i] = v; };
  const qMaxPrefix = (i) => { let r = 0; for (; i > 0; i -= i & -i) if (bit[i] > r) r = bit[i]; return r; };
  const clear = () => bit.fill(0);

  const idx = Array.from({ length: n }, (_, i) => i);
  const fEnd = new Int32Array(n);
  const fStart = new Int32Array(n);

  idx.sort((a, b) => coordinates[a][0] - coordinates[b][0] || coordinates[a][1] - coordinates[b][1]);
  clear();
  for (let i = 0; i < n;) {
    let j = i;
    const x0 = coordinates[idx[i]][0];
    while (j < n && coordinates[idx[j]][0] === x0) j++;
    for (let t = i; t < j; t++) {
      const p = idx[t], ry = yRank.get(coordinates[p][1]);
      fEnd[p] = 1 + qMaxPrefix(ry - 1);
    }
    for (let t = i; t < j; t++) {
      const p = idx[t], ry = yRank.get(coordinates[p][1]);
      updMax(ry, fEnd[p]);
    }
    i = j;
  }

  const updMaxRev = (i, v) => { for (; i <= Y; i += i & -i) if (v > bit[i]) bit[i] = v; };
  const qMaxPrefixRev = (i) => { let r = 0; for (; i > 0; i -= i & -i) if (bit[i] > r) r = bit[i]; return r; };
  idx.sort((a, b) => coordinates[b][0] - coordinates[a][0] || coordinates[b][1] - coordinates[a][1]);
  clear();
  for (let i = 0; i < n;) {
    let j = i;
    const x0 = coordinates[idx[i]][0];
    while (j < n && coordinates[idx[j]][0] === x0) j++;
    for (let t = i; t < j; t++) {
      const p = idx[t], ry = yRank.get(coordinates[p][1]);
      fStart[p] = 1 + qMaxPrefixRev(Y - ry);
    }
    for (let t = i; t < j; t++) {
      const p = idx[t], ry = yRank.get(coordinates[p][1]);
      updMaxRev(Y + 1 - ry, fStart[p]);
    }
    i = j;
  }

  return fEnd[k] + fStart[k] - 1;
};
