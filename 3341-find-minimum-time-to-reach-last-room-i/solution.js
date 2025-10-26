// dijkstra over the grid. To move into a neighbour you must wait until it opens, then spend
/**
 * @param {number[][]} moveTime
 * @return {number}
 */
var minTimeToReach = function (moveTime) {
  const n = moveTime.length, m = moveTime[0].length;
  const dist = new Array(n * m).fill(Infinity);
  dist[0] = 0;
  // binary min-heap of [time, id]
  const ht = [0], hi = [0];
  const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (ht[p] <= ht[i]) break; [ht[p], ht[i]] = [ht[i], ht[p]]; [hi[p], hi[i]] = [hi[i], hi[p]]; i = p; } };
  const down = () => { let i = 0; const sz = ht.length; for (;;) { let l = 2 * i + 1, r = l + 1, sm = i; if (l < sz && ht[l] < ht[sm]) sm = l; if (r < sz && ht[r] < ht[sm]) sm = r; if (sm === i) break; [ht[sm], ht[i]] = [ht[i], ht[sm]]; [hi[sm], hi[i]] = [hi[i], hi[sm]]; i = sm; } };
  const push = (tm, id) => { ht.push(tm); hi.push(id); up(ht.length - 1); };
  const pop = () => { const tm = ht[0], id = hi[0]; const last = ht.length - 1; ht[0] = ht[last]; hi[0] = hi[last]; ht.pop(); hi.pop(); if (ht.length) down(); return [tm, id]; };
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (ht.length) {
    const [d, id] = pop();
    if (d > dist[id]) continue;
    const i = (id / m) | 0, j = id % m;
    if (i === n - 1 && j === m - 1) return d;
    for (const [di, dj] of dirs) {
      const ni = i + di, nj = j + dj;
      if (ni < 0 || ni >= n || nj < 0 || nj >= m) continue;
      const nid = ni * m + nj;
      const nt = Math.max(d, moveTime[ni][nj]) + 1;
      if (nt < dist[nid]) { dist[nid] = nt; push(nt, nid); }
    }
  }
  return dist[n * m - 1];
};
