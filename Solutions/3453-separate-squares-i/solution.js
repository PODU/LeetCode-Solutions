// in a y-slab is the sum of side lengths of squares currently straddling the line. Sweep the distinct
// y breakpoints keeping that slope W; when the cumulative below-area reaches total/2 inside a slab,
// solve linearly. Exact areas use BigInt (l^2 up to 1e18, sum up to ~1e23); the final small offset is
// one float division, accurate to ~1e-7. O(n log n)
/**
 * @param {number[][]} squares
 * @return {number}
 */
var separateSquares = function (squares) {
  const evs = [];
  let total = 0n;
  for (const [, y, l] of squares) {
    const L = BigInt(l);
    total += L * L;
    evs.push([y, l]); // slope +l starting at y
    evs.push([y + l, -l]); // slope -l starting at y+l
  }
  evs.sort((a, b) => a[0] - b[0]);
  const m = evs.length;
  let cum = 0n, W = 0n, idx = 0;
  while (idx < m) {
    const y = evs[idx][0];
    let d = 0;
    while (idx < m && evs[idx][0] === y) { d += evs[idx][1]; idx++; }
    W += BigInt(d);
    if (idx < m && W > 0n) {
      const nextY = evs[idx][0];
      const seg = BigInt(nextY - y);
      const add = W * seg;
      if (2n * (cum + add) >= total) {
        const num = total - 2n * cum; // in [0, 2*add]
        const den = 2n * W;
        return y + Number(num) / Number(den);
      }
      cum += add;
    }
  }
  return Number(evs[m - 1][0]);
};
