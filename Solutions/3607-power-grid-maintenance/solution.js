// union the cables so each station knows its grid (component root). For every component keep a lazy
// min-heap of its station ids; a station going offline is only flagged, and stale (offline) ids are
// otherwise it returns the smallest online id in the component's heap, or -1 if the heap empties. Ids are
/**
 * @param {number} c
 * @param {number[][]} connections
 * @param {number[][]} queries
 * @return {number[]}
 */
var processQueries = function (c, connections, queries) {
  const parent = new Int32Array(c + 1);
  for (let i = 0; i <= c; i++) parent[i] = i;
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  for (const [u, v] of connections) { const ru = find(u), rv = find(v); if (ru !== rv) parent[ru] = rv; }

  const online = new Uint8Array(c + 1).fill(1);
  const heaps = new Array(c + 1).fill(null);
  for (let i = 1; i <= c; i++) {
    const r = find(i);
    if (!heaps[r]) heaps[r] = [];
    heaps[r].push(i); // ascending -> valid min-heap
  }
  const pop = (h) => {
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0; const n = h.length;
      while (true) {
        let sm = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && h[l] < h[sm]) sm = l;
        if (r < n && h[r] < h[sm]) sm = r;
        if (sm === i) break;
        const t = h[i]; h[i] = h[sm]; h[sm] = t; i = sm;
      }
    }
    return top;
  };

  const res = [];
  for (const [type, x] of queries) {
    if (type === 2) { online[x] = 0; continue; }
    if (online[x]) { res.push(x); continue; }
    const h = heaps[find(x)];
    while (h.length && !online[h[0]]) pop(h);
    res.push(h.length ? h[0] : -1);
  }
  return res;
};
