// overlaps count once, so the area below the line y is the area of the UNION of the squares' parts
// below y. Sweep y upward; in each y-slab the covered x-length is the union length of the active
// reaches total/2 inside a slab, solve linearly (covered length constant there). Final offset via one
// float division (~1e-7 accurate). O(n log n)
/**
 * @param {number[][]} squares
 * @return {number}
 */
var separateSquares = function (squares) {
  const n = squares.length;
  const xsSet = new Set();
  for (const [x, , l] of squares) { xsSet.add(x); xsSet.add(x + l); }
  const xs = [...xsSet].sort((a, b) => a - b);
  const M = xs.length - 1; // elementary x-segments
  const xi = new Map(xs.map((v, i) => [v, i]));

  // klee segment tree over segments 0..M-1
  const size = 4 * Math.max(1, M);
  const cnt = new Int32Array(size);
  const cover = new Float64Array(size); // covered length in node
  const update = (node, l, r, ql, qr, val) => {
    if (qr < l || r < ql) return;
    if (ql <= l && r <= qr) {
      cnt[node] += val;
    } else {
      const mid = (l + r) >> 1;
      update(node * 2, l, mid, ql, qr, val);
      update(node * 2 + 1, mid + 1, r, ql, qr, val);
    }
    if (cnt[node] > 0) cover[node] = xs[r + 1] - xs[l];
    else if (l === r) cover[node] = 0;
    else cover[node] = cover[node * 2] + cover[node * 2 + 1];
  };

  // y events: +1 at y_i, -1 at y_i+l over x-range [xi(x), xi(x+l)-1]
  const evs = [];
  for (const [x, y, l] of squares) {
    const lo = xi.get(x), hi = xi.get(x + l) - 1;
    evs.push([y, lo, hi, 1]);
    evs.push([y + l, lo, hi, -1]);
  }
  evs.sort((a, b) => a[0] - b[0]);
  const m = evs.length;

  let total = 0n;
  {
    let i = 0;
    while (i < m) {
      const y = evs[i][0];
      while (i < m && evs[i][0] === y) { update(1, 0, M - 1, evs[i][1], evs[i][2], evs[i][3]); i++; }
      if (i < m) total += BigInt(Math.round(cover[1])) * BigInt(evs[i][0] - y);
    }
  }
  // reset tree
  cnt.fill(0); cover.fill(0);

  // second pass: find crossing
  let cum = 0n, i = 0;
  while (i < m) {
    const y = evs[i][0];
    while (i < m && evs[i][0] === y) { update(1, 0, M - 1, evs[i][1], evs[i][2], evs[i][3]); i++; }
    if (i < m) {
      const W = Math.round(cover[1]);
      if (W > 0) {
        const nextY = evs[i][0];
        const add = BigInt(W) * BigInt(nextY - y);
        if (2n * (cum + add) >= total) {
          const num = total - 2n * cum;
          const den = 2n * BigInt(W);
          return y + Number(num) / Number(den);
        }
        cum += add;
      }
    }
  }
  return Number(evs[m - 1][0]);
};
