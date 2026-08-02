// dijkstra over (cell, parity of next action). Odd actions conform on
// cell's penalty on top of the destination entry cost (i+1)*(j+1). Start pays
// (m-1, n-1). O(mn log mn) with a flat binary heap. (Named BinHeap: LC's
/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} penalty
 * @return {number}
 */
var minCost = function (m, n, penalty) {
  const N = m * n;
  const dist = new Float64Array(2 * N).fill(Infinity);
  // binary heap of [cost, state]
  const hc = [], hs = [];
  const push = (c, s) => {
    let i = hc.length;
    hc.push(c); hs.push(s);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (hc[p] <= hc[i]) break;
      [hc[p], hc[i]] = [hc[i], hc[p]];
      [hs[p], hs[i]] = [hs[i], hs[p]];
      i = p;
    }
  };
  const pop = () => {
    const c = hc[0], s = hs[0];
    const lc = hc.pop(), ls = hs.pop();
    if (hc.length) {
      hc[0] = lc; hs[0] = ls;
      let i = 0;
      for (;;) {
        let sm = i;
        const l = 2 * i + 1, r = l + 1;
        if (l < hc.length && hc[l] < hc[sm]) sm = l;
        if (r < hc.length && hc[r] < hc[sm]) sm = r;
        if (sm === i) break;
        [hc[sm], hc[i]] = [hc[i], hc[sm]];
        [hs[sm], hs[i]] = [hs[i], hs[sm]];
        i = sm;
      }
    }
    return [c, s];
  };
  // state = cell*2 + p, p=1 -> next action is odd (conform right/down)
  const startState = 0 * 2 + 1;
  dist[startState] = 1; // entry cost of (0,0)
  push(1, startState);
  const goal = N - 1;
  while (hc.length) {
    const [c, s] = pop();
    if (c > dist[s]) continue;
    const cell = s >> 1, p = s & 1;
    if (cell === goal) return c;
    const i = (cell / n) | 0, j = cell % n;
    const pen = penalty[i][j];
    const np = p ^ 1;
    {
      const ns = cell * 2 + np;
      const nc = c + pen;
      if (nc < dist[ns]) { dist[ns] = nc; push(nc, ns); }
    }
    for (let d = 0; d < 4; d++) {
      let ni = i, nj = j;
      if (d === 0) nj++;
      else if (d === 1) ni++;
      else if (d === 2) nj--;
      else ni--;
      if (ni < 0 || ni >= m || nj < 0 || nj >= n) continue;
      const conform = p === 1 ? d < 2 : d >= 2;
      const nc = c + (ni + 1) * (nj + 1) + (conform ? 0 : pen);
      const ns = (ni * n + nj) * 2 + np;
      if (nc < dist[ns]) { dist[ns] = nc; push(nc, ns); }
    }
  }
  return -1;
};
