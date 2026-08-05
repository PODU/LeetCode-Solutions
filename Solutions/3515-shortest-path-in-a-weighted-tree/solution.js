// dist(1 -> x) = sum of edge weights on the root-to-x path. An edge (parent p, child c, weight w)
// query is a point (prefix) query. Use a difference Fenwick tree: range-add [l,r] by add(l,+d)/
// add(r+1,-d), point value = prefix sum. O((n+q) log n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var treeQueries = function (n, edges, queries) {
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(2 * (n - 1) >= 0 ? 2 * Math.max(n - 1, 0) : 0);
  const to = new Int32Array(2 * Math.max(n - 1, 0));
  let ec = 0;
  const addEdge = (u, v) => { to[ec] = v; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [u, v] of edges) { addEdge(u, v); addEdge(v, u); }

  const tin = new Int32Array(n + 1), tout = new Int32Array(n + 1), par = new Int32Array(n + 1);
  const order = new Int32Array(n + 1);
  const stack = new Int32Array(n + 1); let sp = 0;
  const it = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) it[i] = head[i];
  let timer = 0;
  par[1] = 0;
  const visited = new Uint8Array(n + 1);
  stack[sp++] = 1; visited[1] = 1; tin[1] = ++timer;
  while (sp > 0) {
    const u = stack[sp - 1];
    let e = it[u], advanced = false;
    while (e !== -1) {
      const v = to[e];
      if (!visited[v]) {
        visited[v] = 1; par[v] = u; tin[v] = ++timer;
        it[u] = nxt[e]; stack[sp++] = v; advanced = true; break;
      }
      e = nxt[e];
    }
    if (!advanced) { it[u] = e; tout[u] = timer; sp--; }
  }

  const bit = new Float64Array(n + 2);
  const bitAdd = (i, d) => { for (; i <= n; i += i & -i) bit[i] += d; };
  const rangeAdd = (l, r, d) => { bitAdd(l, d); bitAdd(r + 1, -d); };
  const query = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };

  // for each edge, child = deeper node; store current weight keyed by child
  const curW = new Float64Array(n + 1);
  const childOf = (u, v) => (par[u] === v ? u : v);
  for (const [u, v, w] of edges) {
    const c = childOf(u, v);
    curW[c] = w;
    rangeAdd(tin[c], tout[c], w);
  }

  const ans = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const c = childOf(q[1], q[2]);
      const d = q[3] - curW[c];
      curW[c] = q[3];
      rangeAdd(tin[c], tout[c], d);
    } else {
      ans.push(query(tin[q[1]]));
    }
  }
  return ans;
};
