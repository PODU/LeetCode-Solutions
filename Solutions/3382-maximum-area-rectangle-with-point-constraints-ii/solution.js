// bottom-left corner BL sees its top-left corner TL as the nearest point directly above it in the
// row. Hence every valid rectangle is generated once by its BL. For each point p take the adjacent
// point above (up) and to the right (right); if the fourth corner (right.x, up.y) also exists, that
// (the corners) — no point inside or on the border. Verify with an offline 2D range-count using a
/**
 * @param {number[]} xCoord
 * @param {number[]} yCoord
 * @return {number}
 */
var maxRectangleArea = function (xCoord, yCoord) {
  const n = xCoord.length;
  const ys = Array.from(new Set(yCoord)).sort((a, b) => a - b);
  const yRank = new Map();
  for (let i = 0; i < ys.length; i++) yRank.set(ys[i], i + 1); // 1-indexed
  const U = ys.length;

  // group by column (x) -> sorted list of y; and by row (y) -> sorted list of x
  const byX = new Map(), byY = new Map();
  const pset = new Set();
  for (let i = 0; i < n; i++) {
    const x = xCoord[i], y = yCoord[i];
    if (!byX.has(x)) byX.set(x, []);
    byX.get(x).push(y);
    if (!byY.has(y)) byY.set(y, []);
    byY.get(y).push(x);
    pset.add(x * 100000001 + y);
  }
  for (const arr of byX.values()) arr.sort((a, b) => a - b);
  for (const arr of byY.values()) arr.sort((a, b) => a - b);

  // up[key] = nearest y above in the same column; right[key] = nearest x to the right in the same row
  const upY = new Map(), rightX = new Map();
  for (const [x, arr] of byX) for (let i = 0; i + 1 < arr.length; i++) upY.set(x * 100000001 + arr[i], arr[i + 1]);
  for (const [y, arr] of byY) for (let i = 0; i + 1 < arr.length; i++) rightX.set(arr[i] * 100000001 + y, arr[i + 1]);

  const cand = []; // {x1,y1,x2,y2}
  for (let i = 0; i < n; i++) {
    const x1 = xCoord[i], y1 = yCoord[i];
    const key = x1 * 100000001 + y1;
    if (!upY.has(key) || !rightX.has(key)) continue;
    const y2 = upY.get(key), x2 = rightX.get(key);
    if (pset.has(x2 * 100000001 + y2)) cand.push([x1, y1, x2, y2]);
  }
  if (cand.length === 0) return -1;

  // count = f(x2, y1..y2) - f(x1-1, y1..y2), where f adds points with x <= X
  // build events keyed by X threshold: (X, candIdx, sign, yloRank, yhiRank)
  const events = [];
  for (let c = 0; c < cand.length; c++) {
    const [x1, y1, x2, y2] = cand[c];
    const rlo = yRank.get(y1) - 1; // count y < y1
    const rhi = yRank.get(y2); // count y <= y2
    events.push([x2, c, 1, rlo, rhi]);
    events.push([x1 - 1, c, -1, rlo, rhi]);
  }
  events.sort((a, b) => a[0] - b[0]);

  // points sorted by x
  const pts = [];
  for (let i = 0; i < n; i++) pts.push([xCoord[i], yRank.get(yCoord[i])]);
  pts.sort((a, b) => a[0] - b[0]);

  const bit = new Int32Array(U + 1);
  const add = (i) => { for (; i <= U; i += i & -i) bit[i]++; };
  const sum = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };

  const counts = new Int32Array(cand.length);
  let pi = 0;
  for (const [X, c, sign, rlo, rhi] of events) {
    while (pi < pts.length && pts[pi][0] <= X) { add(pts[pi][1]); pi++; }
    const val = sum(rhi) - sum(rlo);
    counts[c] += sign * val;
  }

  let ans = -1;
  for (let c = 0; c < cand.length; c++) {
    if (counts[c] === 4) {
      const [x1, y1, x2, y2] = cand[c];
      const area = (x2 - x1) * (y2 - y1);
      if (area > ans) ans = area;
    }
  }
  return ans;
};
