// and count, per residue x, how many j give product(start..j) % k == x. Build a segment tree where each
// (k <= 5). Combining left L then right R: prod = pL*pR; F[in][x] = L.F[in][x] + R.F[(in*pL)%k][x]
// covering [start, n-1] left to right carrying the running incoming residue (start = 1) and sum
// node.F[cur][x]. Point updates recompute a leaf and combine up. O((n + q log n) * k^2)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var resultArray = function (nums, k, queries) {
  const n = nums.length;
  let sz = 1;
  while (sz < n) sz <<= 1;
  const KK = k * k;
  const prod = new Int32Array(2 * sz).fill(1); // identity for padding
  const F = new Int32Array(2 * sz * KK);

  const setLeaf = (pos, e) => {
    prod[pos] = e % k;
    const base = pos * KK;
    for (let t = 0; t < KK; t++) F[base + t] = 0;
    const ee = e % k;
    for (let inR = 0; inR < k; inR++) F[base + inR * k + (inR * ee) % k] = 1;
  };
  const pull = (node) => {
    const l = 2 * node, r = 2 * node + 1;
    const pL = prod[l];
    prod[node] = (pL * prod[r]) % k;
    const bN = node * KK, bL = l * KK, bR = r * KK;
    for (let inR = 0; inR < k; inR++) {
      const shifted = (inR * pL) % k;
      for (let x = 0; x < k; x++) {
        F[bN + inR * k + x] = F[bL + inR * k + x] + F[bR + shifted * k + x];
      }
    }
  };

  for (let i = 0; i < n; i++) setLeaf(sz + i, nums[i]);
  for (let node = sz - 1; node >= 1; node--) pull(node);

  const queryX = (ql, x) => {
    let lo = ql + sz, hi = (sz - 1) + sz;
    const leftSegs = [], rightSegs = [];
    while (lo <= hi) {
      if (lo & 1) leftSegs.push(lo++);
      if (!(hi & 1)) rightSegs.push(hi--);
      lo >>= 1; hi >>= 1;
    }
    let cur = 1 % k, ans = 0; // empty-prefix product is 1, reduced mod k (handles k == 1)
    for (let i = 0; i < leftSegs.length; i++) {
      const id = leftSegs[i];
      ans += F[id * KK + cur * k + x];
      cur = (cur * prod[id]) % k;
    }
    for (let i = rightSegs.length - 1; i >= 0; i--) {
      const id = rightSegs[i];
      ans += F[id * KK + cur * k + x];
      cur = (cur * prod[id]) % k;
    }
    return ans;
  };

  const result = [];
  for (const [idx, val, start, x] of queries) {
    let pos = sz + idx;
    setLeaf(pos, val);
    for (pos >>= 1; pos >= 1; pos >>= 1) pull(pos);
    result.push(queryX(start, x));
  }
  return result;
};
