// for a split at k, a prime value p contributes [min-position(p) < k] (it appears in the prefix) plus
// [max-position(p) >= k] (it appears in the suffix). So define f(k) = sum over primes of those two
// indicators; the answer for the current array is max over k in [1, n-1] of f(k). Each prime p with
// occurrences adds +1 to f on k in [lo+1, n-1] (prefix) and +1 on k in [1, hi] (suffix), where lo/hi are
// each prime keep an ordered set of its positions (a treap) to know lo and hi. Each update moves one
// index between two primes' sets and re-applies their range contributions. O((n + q) log n)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximumCount = function (nums, queries) {
  const n = nums.length;
  const MAXV = 100001;
  const isP = new Uint8Array(MAXV);
  for (let i = 2; i < MAXV; i++) isP[i] = 1;
  for (let i = 2; i * i < MAXV; i++) if (isP[i]) for (let j = i * i; j < MAXV; j += i) isP[j] = 0;

  const CAP = n + queries.length + 2;
  const LC = new Int32Array(CAP), RC = new Int32Array(CAP);
  const PR = new Float64Array(CAP), KEY = new Int32Array(CAP);
  let nodeCnt = 0;
  const newNode = (k) => { const x = ++nodeCnt; KEY[x] = k; PR[x] = Math.random(); LC[x] = RC[x] = 0; return x; };
  // split by key: nodes with KEY < key go left
  const split = (t, key, out) => {
    if (t === 0) { out[0] = 0; out[1] = 0; return; }
    if (KEY[t] < key) { split(RC[t], key, out); RC[t] = out[0]; out[0] = t; }
    else { split(LC[t], key, out); LC[t] = out[1]; out[1] = t; }
  };
  const merge = (a, b) => {
    if (a === 0) return b;
    if (b === 0) return a;
    if (PR[a] > PR[b]) { RC[a] = merge(RC[a], b); return a; }
    LC[b] = merge(a, LC[b]); return b;
  };
  const tmp = [0, 0], tmp2 = [0, 0];
  const insert = (root, key) => { split(root, key, tmp); const nd = newNode(key); return merge(merge(tmp[0], nd), tmp[1]); };
  const erase = (root, key) => { split(root, key, tmp); split(tmp[1], key + 1, tmp2); return merge(tmp[0], tmp2[1]); };
  const treapMin = (t) => { while (LC[t]) t = LC[t]; return KEY[t]; };
  const treapMax = (t) => { while (RC[t]) t = RC[t]; return KEY[t]; };

  const roots = new Int32Array(MAXV);
  const appliedLo = new Int32Array(MAXV).fill(-1);
  const appliedHi = new Int32Array(MAXV).fill(-1);

  // ---- lazy segment tree over k in [1, n-1], range-add + global max ----
  const S = n - 1; // at least 1 since n >= 2
  const maxv = new Int32Array(4 * S);
  const lazy = new Int32Array(4 * S);
  const upd = (node, nl, nr, l, r, val) => {
    if (l <= nl && nr <= r) { maxv[node] += val; lazy[node] += val; return; }
    const mid = (nl + nr) >> 1, ln = node << 1, rn = ln | 1;
    if (l <= mid) upd(ln, nl, mid, l, r, val);
    if (r > mid) upd(rn, mid + 1, nr, l, r, val);
    maxv[node] = Math.max(maxv[ln], maxv[rn]) + lazy[node];
  };
  const addRange = (l, r, val) => { if (l <= r) upd(1, 1, S, l, r, val); };

  const updatePrefix = (v, newLo) => {
    const old = appliedLo[v];
    if (old === newLo) return;
    if (old >= 0) addRange(old + 1, S, -1); // prefix range [lo+1, n-1]
    if (newLo >= 0) addRange(newLo + 1, S, +1);
    appliedLo[v] = newLo;
  };
  const updateSuffix = (v, newHi) => {
    const old = appliedHi[v];
    if (old === newHi) return;
    if (old >= 1) addRange(1, old, -1); // suffix range [1, hi]
    if (newHi >= 1) addRange(1, newHi, +1);
    appliedHi[v] = newHi;
  };
  const refresh = (v) => {
    const root = roots[v];
    const lo = root ? treapMin(root) : -1;
    const hi = root ? treapMax(root) : -1;
    updatePrefix(v, lo);
    updateSuffix(v, hi);
  };

  // build
  const touched = new Set();
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    if (v < MAXV && isP[v]) { roots[v] = insert(roots[v], i); touched.add(v); }
  }
  for (const v of touched) refresh(v);

  const ans = [];
  for (const [idx, val] of queries) {
    const oldv = nums[idx];
    if (oldv < MAXV && isP[oldv]) { roots[oldv] = erase(roots[oldv], idx); refresh(oldv); }
    nums[idx] = val;
    if (val < MAXV && isP[val]) { roots[val] = insert(roots[val], idx); refresh(val); }
    ans.push(maxv[1]);
  }
  return ans;
};
