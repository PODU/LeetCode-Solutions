// pathxor[u] = XOR of vals along root->u. For each query (u, k) we need the kth smallest DISTINCT
// pathxor value inside u's subtree. Solve offline with DSU-on-tree (Sack): keep a global Fenwick over
// the value domain (< 2^17) marking which distinct values are currently "active". Process each node so
// recursion (n up to 5e4, tree may be a chain)
/**
 * @param {number[]} par
 * @param {number[]} vals
 * @param {number[][]} queries
 * @return {number[]}
 */
var kthSmallest = function (par, vals, queries) {
  const n = vals.length;
  // children CSR
  const cstart = new Int32Array(n + 1);
  for (let i = 1; i < n; i++) cstart[par[i] + 1]++;
  for (let i = 0; i < n; i++) cstart[i + 1] += cstart[i];
  const cadj = new Int32Array(n);
  const tmp = cstart.slice(0, n);
  for (let i = 1; i < n; i++) { const p = par[i]; cadj[tmp[p]++] = i; }

  const pathxor = new Int32Array(n);
  const size = new Int32Array(n);
  const heavy = new Int32Array(n).fill(-1);
  const tin = new Int32Array(n), tout = new Int32Array(n), enode = new Int32Array(n);
  let timer = 0;
  {
    const st = new Int32Array(n);
    const it = new Int32Array(n); // next child pointer
    let sp = 0;
    st[sp] = 0; it[0] = cstart[0]; pathxor[0] = vals[0]; tin[0] = timer; enode[timer] = 0; timer++;
    while (sp >= 0) {
      const u = st[sp];
      if (it[sp] < cstart[u + 1]) {
        const c = cadj[it[sp]++];
        pathxor[c] = pathxor[u] ^ vals[c];
        tin[c] = timer; enode[timer] = c; timer++;
        sp++; st[sp] = c; it[sp] = cstart[c];
      } else {
        // post: finalize size/heavy/tout
        size[u] = 1;
        let best = -1, bestc = -1;
        for (let e = cstart[u]; e < cstart[u + 1]; e++) {
          const c = cadj[e];
          size[u] += size[c];
          if (size[c] > best) { best = size[c]; bestc = c; }
        }
        heavy[u] = bestc;
        tout[u] = timer - 1;
        sp--;
      }
    }
  }

  const LOG = 17, D = 1 << LOG;
  const tree = new Int32Array(D + 1);
  const cnt = new Int32Array(D);
  const upd = (v, d) => { for (let i = v + 1; i <= D; i += i & -i) tree[i] += d; };
  const addNode = (node) => { const v = pathxor[node]; if (++cnt[v] === 1) upd(v, 1); };
  const remNode = (node) => { const v = pathxor[node]; if (--cnt[v] === 0) upd(v, -1); };
  const kth = (k) => {
    let pos = 0, rem = k;
    for (let b = LOG; b >= 0; b--) {
      const nx = pos + (1 << b);
      if (nx <= D && tree[nx] < rem) { pos = nx; rem -= tree[nx]; }
    }
    // pos is index (0-based count consumed); the answer value is pos (1-based idx = pos+1 -> value pos)
    return pos >= D ? -1 : pos;
  };

  // group queries by node
  const q = queries.length;
  const qstart = new Int32Array(n + 1);
  for (let j = 0; j < q; j++) qstart[queries[j][0] + 1]++;
  for (let i = 0; i < n; i++) qstart[i + 1] += qstart[i];
  const qidx = new Int32Array(q);
  const qtmp = qstart.slice(0, n);
  for (let j = 0; j < q; j++) { const u = queries[j][0]; qidx[qtmp[u]++] = j; }
  const ans = new Array(q).fill(-1);

  const addSubtree = (u) => { for (let t = tin[u]; t <= tout[u]; t++) addNode(enode[t]); };
  const remSubtree = (u) => { for (let t = tin[u]; t <= tout[u]; t++) remNode(enode[t]); };

  // iterative Sack. Frame: node, keep, ci (index into children, heavy processed last)
  // build per-node ordered children with heavy last so heavy is the final recursion (kept)
  const fnode = new Int32Array(n + 5);
  const fkeep = new Uint8Array(n + 5);
  const fci = new Int32Array(n + 5); // pointer into cadj range
  const fheavyDone = new Uint8Array(n + 5);
  let fp = 0;
  fnode[0] = 0; fkeep[0] = 1; fci[0] = cstart[0]; fheavyDone[0] = 0;
  while (fp >= 0) {
    const u = fnode[fp];
    const h = heavy[u];
    // process all light children first, then the heavy child last
    if (fci[fp] < cstart[u + 1]) {
      const c = cadj[fci[fp]++];
      if (c === h) continue; // skip heavy in this pass; handled after lights
      // recurse light child with keep=false
      fp++;
      fnode[fp] = c; fkeep[fp] = 0; fci[fp] = cstart[c]; fheavyDone[fp] = 0;
      continue;
    }
    if (h !== -1 && !fheavyDone[fp]) {
      fheavyDone[fp] = 1;
      fp++;
      fnode[fp] = h; fkeep[fp] = 1; fci[fp] = cstart[h]; fheavyDone[fp] = 0;
      continue;
    }
    addNode(u);
    for (let e = cstart[u]; e < cstart[u + 1]; e++) {
      const c = cadj[e];
      if (c !== h) addSubtree(c);
    }
    // answer queries
    for (let e = qstart[u]; e < qstart[u + 1]; e++) {
      const j = qidx[e];
      ans[j] = kth(queries[j][1]);
    }
    if (!fkeep[fp]) remSubtree(u);
    fp--;
  }
  return ans;
};
