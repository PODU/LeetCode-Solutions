// slide a window of size k. The x-sum keeps only the x most frequent elements ranked by
// BST (treap) of the current (freq, value) pairs ordered ascending, each carrying value
// keys = totalSum - (sum of the smallest total-x keys). Each window step changes two
// the query is O(log n). O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function (nums, k, x) {
  // treap nodes stored in typed arrays; key = (f, v) ascending
  const CAP = k + 5;
  const kf = new Int32Array(CAP); // frequency part of key
  const kv = new Int32Array(CAP); // value part of key
  const pri = new Float64Array(CAP);
  const lc = new Int32Array(CAP); // left child (0 = null)
  const rc = new Int32Array(CAP);
  const sz = new Int32Array(CAP);
  const sum = new Float64Array(CAP); // subtree sum of node values
  const self = new Float64Array(CAP); // this node's value = f*v
  let cntNodes = 0;
  const free = [];
  let root = 0;

  const upd = (t) => { sz[t] = 1 + sz[lc[t]] + sz[rc[t]]; sum[t] = self[t] + sum[lc[t]] + sum[rc[t]]; };
  // rng
  let seed = 123456789 >>> 0;
  const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed; };

  const newNode = (f, v) => {
    const t = free.length ? free.pop() : ++cntNodes;
    kf[t] = f; kv[t] = v; pri[t] = rnd(); lc[t] = 0; rc[t] = 0; self[t] = f * v; upd(t);
    return t;
  };
  const cmp = (f, v, t) => (f !== kf[t]) ? (f - kf[t]) : (v - kv[t]);

  // split t into [left (< key), right (>= key)]
  const splitPair = (t, f, v) => {
    // returns [left, right]
    if (t === 0) return [0, 0];
    if (cmp(f, v, t) > 0) {
      const [l2, r2] = splitPair(rc[t], f, v);
      rc[t] = l2; upd(t);
      return [t, r2];
    } else {
      const [l2, r2] = splitPair(lc[t], f, v);
      lc[t] = r2; upd(t);
      return [l2, t];
    }
  };
  const merge = (a, b) => {
    if (a === 0) return b;
    if (b === 0) return a;
    if (pri[a] > pri[b]) { rc[a] = merge(rc[a], b); upd(a); return a; }
    else { lc[b] = merge(a, lc[b]); upd(b); return b; }
  };

  const insert = (f, v) => {
    const [l, r] = splitPair(root, f, v); // l: < key, r: >= key
    root = merge(merge(l, newNode(f, v)), r);
  };
  const erase = (f, v) => {
    const [l, mr] = splitPair(root, f, v); // l: < key
    // split mr into == key (single) and > key
    const [m, r] = splitPair(mr, f, v + 1); // m: keys with (f,v)..(f,v) since next is (f,v+1)
    if (m !== 0) free.push(m);
    root = merge(l, r);
  };

  // sum of the smallest m keys (in-order)
  const sumFirst = (t, m) => {
    if (t === 0 || m <= 0) return 0;
    const ls = sz[lc[t]];
    if (m <= ls) return sumFirst(lc[t], m);
    return sum[lc[t]] + self[t] + sumFirst(rc[t], m - ls - 1);
  };

  const freq = new Map();
  const setFreq = (v, nf) => {
    const of = freq.get(v) || 0;
    if (of === nf) return;
    if (of > 0) erase(of, v);
    if (nf > 0) insert(nf, v);
    if (nf > 0) freq.set(v, nf); else freq.delete(v);
  };

  const n = nums.length;
  const res = [];
  const xSum = () => {
    const total = sz[root];
    const drop = total > x ? total - x : 0;
    return sum[root] - sumFirst(root, drop);
  };

  for (let i = 0; i < n; i++) {
    const v = nums[i];
    setFreq(v, (freq.get(v) || 0) + 1);
    if (i >= k) {
      const out = nums[i - k];
      setFreq(out, (freq.get(out) || 0) - 1);
    }
    if (i >= k - 1) res.push(xSum());
  }
  return res;
};
