// iff popcount(M[u] ^ M[v] ^ bit(s[lca])) <= 1. Updates xor a letter-pair
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} s
 * @param {string[]} queries
 * @return {boolean[]}
 */
var palindromePath = function (n, edges, s, queries) {
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * n);
  const to = new Int32Array(2 * n);
  let ec = 0;
  for (const [a, b] of edges) {
    to[ec] = b; nxt[ec] = head[a]; head[a] = ec++;
    to[ec] = a; nxt[ec] = head[b]; head[b] = ec++;
  }
  const LOG = 17;
  const up = new Int32Array(LOG * n);
  const depth = new Int32Array(n);
  const tin = new Int32Array(n), tout = new Int32Array(n);
  const M0 = new Int32Array(n);
  const cur = new Int32Array(n);
  for (let i = 0; i < n; i++) cur[i] = s.charCodeAt(i) - 97;
  let timer = 0;
  const stack = [0];
  const seen = new Uint8Array(n);
  seen[0] = 1;
  up[0] = 0;
  const order = new Int32Array(n);
  let oi = 0;
  while (stack.length) {
    const u = stack.pop();
    order[oi++] = u;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) {
        seen[v] = 1;
        up[v] = u;
        depth[v] = depth[u] + 1;
        stack.push(v);
      }
    }
  }
  // tin/tout via iterative DFS (proper subtree intervals)
  {
    const st2 = [0];
    const state = new Int32Array(n).fill(-2); // edge iterator
    const parent = up;
    state[0] = head[0];
    tin[0] = timer++;
    M0[0] = 1 << cur[0];
    while (st2.length) {
      const u = st2[st2.length - 1];
      let e = state[u];
      let advanced = false;
      while (e !== -1) {
        const v = to[e];
        e = nxt[e];
        if (v !== parent[u] || u === 0 && false) {
          if (tin[v] === 0 && v !== 0) {
            state[u] = e;
            tin[v] = timer++;
            M0[v] = M0[u] ^ (1 << cur[v]);
            state[v] = head[v];
            st2.push(v);
            advanced = true;
            break;
          }
        }
      }
      if (!advanced) {
        state[u] = -1;
        tout[u] = timer - 1;
        st2.pop();
      }
    }
  }
  for (let k = 1; k < LOG; k++) {
    for (let i = 0; i < oi; i++) {
      const v = order[i];
      up[k * n + v] = up[(k - 1) * n + up[(k - 1) * n + v]];
    }
  }
  const lca = (a, b) => {
    if (depth[a] < depth[b]) { const t = a; a = b; b = t; }
    let d = depth[a] - depth[b];
    for (let k = 0; k < LOG; k++) if (d & (1 << k)) a = up[k * n + a];
    if (a === b) return a;
    for (let k = LOG - 1; k >= 0; k--) {
      if (up[k * n + a] !== up[k * n + b]) { a = up[k * n + a]; b = up[k * n + b]; }
    }
    return up[a];
  };
  const bit = new Int32Array(n + 1);
  const bupd = (i, v) => { for (i++; i <= n; i += i & -i) bit[i] ^= v; };
  const bq = i => { let r = 0; for (i++; i > 0; i -= i & -i) r ^= bit[i]; return r; };
  const rangeXor = (l, r, v) => { bupd(l, v); if (r + 1 <= n - 1) bupd(r + 1, v); };
  const maskOf = u => M0[u] ^ bq(tin[u]);
  const ans = [];
  for (const q of queries) {
    const parts = q.split(' ');
    if (parts[0] === 'update') {
      const u = +parts[1];
      const c = parts[2].charCodeAt(0) - 97;
      const delta = (1 << cur[u]) ^ (1 << c);
      if (delta !== 0) rangeXor(tin[u], tout[u], delta);
      cur[u] = c;
    } else {
      const u = +parts[1], v = +parts[2];
      const w = lca(u, v);
      let mask = maskOf(u) ^ maskOf(v) ^ (1 << cur[w]);
      let pc = 0;
      while (mask) { pc += mask & 1; mask >>= 1; }
      ans.push(pc <= 1);
    }
  }
  return ans;
};
