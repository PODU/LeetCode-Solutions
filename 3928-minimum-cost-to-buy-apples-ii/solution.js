// per start i: Dijkstra with cost metric and with cost*tax metric; answer
// min over j of Dc(i,j) + prices[j] + Dt(i,j). n <= 1000, e <= 2000 so n
/**
 * @param {number} n
 * @param {number[]} prices
 * @param {number[][]} roads
 * @return {number[]}
 */
var minCost = function (n, prices, roads) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, c, t] of roads) {
    adj[u].push([v, c, c * t]);
    adj[v].push([u, c, c * t]);
  }
  // binary min-heap dijkstra returning dist array for a weight index (1 or 2)
  const dijkstra = (src, wi) => {
    const dist = new Float64Array(n).fill(Infinity);
    dist[src] = 0;
    const hd = [0], hn = [src];
    const push = (d, u) => {
      hd.push(d); hn.push(u);
      let i = hd.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (hd[p] <= hd[i]) break;
        const t1 = hd[p]; hd[p] = hd[i]; hd[i] = t1;
        const t2 = hn[p]; hn[p] = hn[i]; hn[i] = t2;
        i = p;
      }
    };
    const pop = () => {
      const d = hd[0], u = hn[0];
      const ld = hd.pop(), lu = hn.pop();
      if (hd.length) {
        hd[0] = ld; hn[0] = lu;
        let i = 0;
        for (;;) {
          let m = i;
          const l = 2 * i + 1, r = l + 1;
          if (l < hd.length && hd[l] < hd[m]) m = l;
          if (r < hd.length && hd[r] < hd[m]) m = r;
          if (m === i) break;
          const t1 = hd[m]; hd[m] = hd[i]; hd[i] = t1;
          const t2 = hn[m]; hn[m] = hn[i]; hn[i] = t2;
          i = m;
        }
      }
      return [d, u];
    };
    while (hd.length) {
      const [d, u] = pop();
      if (d > dist[u]) continue;
      for (const e of adj[u]) {
        const v = e[0], w = e[wi];
        if (d + w < dist[v]) {
          dist[v] = d + w;
          push(d + w, v);
        }
      }
    }
    return dist;
  };
  const ans = new Array(n);
  for (let i = 0; i < n; i++) {
    const dc = dijkstra(i, 1);
    const dt = dijkstra(i, 2);
    let best = prices[i];
    for (let j = 0; j < n; j++) {
      if (dc[j] < Infinity && dt[j] < Infinity) {
        const tot = dc[j] + prices[j] + dt[j];
        if (tot < best) best = tot;
      }
    }
    ans[i] = best;
  }
  return ans;
};
