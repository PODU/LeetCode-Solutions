// A forward move adds m = max(x, y) to one coordinate, and afterward the changed coordinate is >= the
// other. So working backwards from (tx, ty): if the two coords differ, the larger one was changed last
// (0, v) or (v, 0), so branch on both. Each step shrinks the max like the Euclidean algorithm, so the
// descent is O(log(max)) with at most a couple of branch points
/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} tx
 * @param {number} ty
 * @return {number}
 */
var minMoves = function (sx, sy, tx, ty) {
  const INF = Infinity;
  const solve = (X, Y) => {
    let steps = 0;
    while (true) {
      if (X === sx && Y === sy) return steps;
      if (X < sx || Y < sy) return INF;
      if (X === 0 && Y === 0) return INF;
      if (X > Y) {
        if (X < 2 * Y) X = X - Y;
        else { if (X % 2 !== 0) return INF; X = X / 2; }
        steps++;
      } else if (Y > X) {
        if (Y < 2 * X) Y = Y - X;
        else { if (Y % 2 !== 0) return INF; Y = Y / 2; }
        steps++;
      } else {
        // X === Y > 0 and not the start: predecessor is (0, X) or (X, 0)
        const a = solve(0, X);
        const b = solve(X, 0);
        const best = Math.min(a, b);
        return best === INF ? INF : steps + 1 + best;
      }
    }
  };
  const r = solve(tx, ty);
  return r === INF ? -1 : r;
};
