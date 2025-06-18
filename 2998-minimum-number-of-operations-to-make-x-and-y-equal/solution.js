/**
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var minimumOperationsToMakeEqual = function (x, y) {
  if (x <= y) return y - x;
  const cap = 2 * Math.max(x, y) + 2;
  const dist = new Map();
  dist.set(x, 0);
  const q = [x];
  let head = 0;
  while (head < q.length) {
    const v = q[head++];
    const d = dist.get(v);
    if (v === y) return d;
    const nb = [];
    if (v % 11 === 0) nb.push(v / 11);
    if (v % 5 === 0) nb.push(v / 5);
    nb.push(v - 1, v + 1);
    for (const w of nb) {
      if (w < 0 || w > cap) continue;
      if (!dist.has(w)) { dist.set(w, d + 1); q.push(w); }
    }
  }
  return Math.abs(x - y);
};
