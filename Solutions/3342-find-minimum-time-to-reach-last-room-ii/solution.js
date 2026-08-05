// arrival = max(currentTime, moveTime[nb]) + ((ni+nj) & 1 ? 1 : 2)
// dijkstra over the grid (up to 750x750). Flattened binary heap
/**
 * @param {number[][]} moveTime
 * @return {number}
 */
var minTimeToReach = function (moveTime) {
  const n = moveTime.length, m = moveTime[0].length;
  const dist = new Float64Array(n * m).fill(Infinity);
  dist[0] = 0;
  const ht = new Float64Array(n * m * 4);
  const hi = new Int32Array(n * m * 4);
  let sz = 0;
  const push = (tm, id) => {
    let i = sz++; ht[i] = tm; hi[i] = id;
    while (i > 0) { const p = (i - 1) >> 1; if (ht[p] <= ht[i]) break; const t = ht[p]; ht[p] = ht[i]; ht[i] = t; const q = hi[p]; hi[p] = hi[i]; hi[i] = q; i = p; }
  };
  const pop = () => {
    const rt = ht[0], rid = hi[0]; sz--;
    ht[0] = ht[sz]; hi[0] = hi[sz];
    let i = 0;
    for (;;) { let l = 2 * i + 1, r = l + 1, sm = i; if (l < sz && ht[l] < ht[sm]) sm = l; if (r < sz && ht[r] < ht[sm]) sm = r; if (sm === i) break; const t = ht[sm]; ht[sm] = ht[i]; ht[i] = t; const q = hi[sm]; hi[sm] = hi[i]; hi[i] = q; i = sm; }
    return [rt, rid];
  };
  push(0, 0);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (sz) {
    const [d, id] = pop();
    if (d > dist[id]) continue;
    const i = (id / m) | 0, j = id % m;
    if (i === n - 1 && j === m - 1) return d;
    for (const [di, dj] of dirs) {
      const ni = i + di, nj = j + dj;
      if (ni < 0 || ni >= n || nj < 0 || nj >= m) continue;
      const nid = ni * m + nj;
      const cost = ((ni + nj) & 1) ? 1 : 2;
      const nt = Math.max(d, moveTime[ni][nj]) + cost;
      if (nt < dist[nid]) { dist[nid] = nt; push(nt, nid); }
    }
  }
  return dist[n * m - 1];
};
