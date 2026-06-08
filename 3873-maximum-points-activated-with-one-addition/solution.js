// union points sharing x or y (DSU over point/x/y nodes); the new point can
// bridge at most two components: top1 + top2 + 1. O(n alpha)
/**
 * @param {number[][]} points
 * @return {number}
 */
var maxActivated = function (points) {
  const n = points.length;
  const parent = new Int32Array(3 * n).fill(-1);
  const find = x => {
    let r = x;
    while (parent[r] >= 0) r = parent[r];
    while (parent[x] >= 0) { const nx = parent[x]; parent[x] = r; x = nx; }
    return r;
  };
  const union = (a, b) => {
    a = find(a); b = find(b);
    if (a === b) return;
    if (parent[a] > parent[b]) { const t = a; a = b; b = t; }
    parent[a] += parent[b];
    parent[b] = a;
  };
  const xId = new Map(), yId = new Map();
  let next = n;
  for (let i = 0; i < n; i++) {
    const [x, y] = points[i];
    if (!xId.has(x)) xId.set(x, next++);
    if (!yId.has(y)) yId.set(y, next++);
    union(i, xId.get(x));
    union(i, yId.get(y));
  }
  // component sizes counting only point nodes
  const size = new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    size.set(r, (size.get(r) || 0) + 1);
  }
  let top1 = 0, top2 = 0;
  for (const s of size.values()) {
    if (s > top1) { top2 = top1; top1 = s; }
    else if (s > top2) top2 = s;
  }
  return top1 + top2 + 1;
};
