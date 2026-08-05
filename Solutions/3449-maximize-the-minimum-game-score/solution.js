// rightward (1 while progressing right, then 0 after turning back at the chosen end index p). Then
// p), and the return edges [p,n-2] take a right-to-left greedy Lret (also independent of p, anchored
// by c[n-1]>=req[n-1]); only the boundary node p may force raising L[p]. So min over p is one O(n)
/**
 * @param {number[]} points
 * @param {number} m
 * @return {number}
 */
var maxScore = function (points, m) {
  const n = points.length;
  const req = new Float64Array(n);
  const A = new Float64Array(n); // forward greedy L for edges 0..n-2
  const PA = new Float64Array(n); // prefix sums of A
  const Lret = new Float64Array(n); // return greedy L for edges 0..n-2
  const suf = new Float64Array(n + 1); // suffix sums of Lret

  const minMoves = () => {
    // forward greedy
    A[0] = Math.max(0, req[0] - 1);
    for (let j = 1; j <= n - 2; j++) A[j] = Math.max(0, req[j] - 1 - A[j - 1]);
    PA[0] = A[0];
    for (let j = 1; j <= n - 2; j++) PA[j] = PA[j - 1] + A[j];
    Lret[n - 2] = Math.max(1, req[n - 1]);
    for (let j = n - 3; j >= 0; j--) Lret[j] = Math.max(1, req[j + 1] - Lret[j + 1]);
    suf[n - 1] = 0;
    for (let j = n - 2; j >= 0; j--) suf[j] = suf[j + 1] + Lret[j];

    let best = Infinity;
    for (let p = 0; p <= n - 1; p++) {
      let sumL, base;
      if (p === n - 1) {
        sumL = PA[n - 2];
        const need = req[n - 1] - 1; if (A[n - 2] < need) sumL += need - A[n - 2];
      } else if (p === 0) {
        sumL = suf[0];
        const need = req[0] - 1; if (Lret[0] < need) sumL += need - Lret[0];
      } else {
        sumL = PA[p - 1] + suf[p];
        const needLp = req[p] - 1 - A[p - 1]; if (Lret[p] < needLp) sumL += needLp - Lret[p];
      }
      const tot = 1 + p + 2 * sumL;
      if (tot < best) best = tot;
    }
    return best;
  };

  const feasible = (T) => {
    if (T <= 0) return true;
    for (let i = 0; i < n; i++) req[i] = Math.ceil(T / points[i]);
    return minMoves() <= m;
  };

  let maxP = 0;
  for (const x of points) if (x > maxP) maxP = x;
  let lo = 0, hi = maxP * m;
  while (lo < hi) {
    const mid = lo + Math.ceil((hi - lo) / 2);
    if (feasible(mid)) lo = mid; else hi = mid - 1;
  }
  return lo;
};
