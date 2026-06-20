// and at most ~12 indices can be "pinned" (each b has <= 6 primes), so
// testing 13 candidates via segment-tree prefix/suffix gcd suffices
/**
 * @param {number[]} nums
 * @param {number} p
 * @param {number[][]} queries
 * @return {number}
 */
var countGoodSubseq = function (nums, p, queries) {
  const n = nums.length;
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  let sz = 1;
  while (sz < n) sz <<= 1;
  const tree = new Int32Array(2 * sz);
  const bval = v => (v % p === 0 ? v / p : 0);
  const b = new Int32Array(n);
  let m = 0;
  for (let i = 0; i < n; i++) {
    b[i] = bval(nums[i]);
    if (b[i] > 0) m++;
    tree[sz + i] = b[i];
  }
  for (let i = sz - 1; i >= 1; i--) tree[i] = gcd(tree[2 * i], tree[2 * i + 1]);
  const update = (i, v) => {
    let x = sz + i;
    tree[x] = v;
    x >>= 1;
    while (x >= 1) { tree[x] = gcd(tree[2 * x], tree[2 * x + 1]); x >>= 1; }
  };
  const rangeGcd = (l, r) => { // [l, r)
    if (l >= r) return 0;
    let res = 0;
    let lo = l + sz, hi = r + sz;
    while (lo < hi) {
      if (lo & 1) res = gcd(res, tree[lo++]);
      if (hi & 1) res = gcd(res, tree[--hi]);
      lo >>= 1; hi >>= 1;
    }
    return res;
  };
  let ans = 0;
  for (const [idx, val] of queries) {
    if (b[idx] > 0) m--;
    b[idx] = bval(val);
    if (b[idx] > 0) m++;
    nums[idx] = val;
    update(idx, b[idx]);
    if (m === 0) continue;
    const g = tree[1];
    if (g !== 1) continue;
    if (m < n) { ans++; continue; }
    let ok = false;
    const lim = Math.min(n, 13);
    for (let i = 0; i < lim && !ok; i++) {
      if (gcd(rangeGcd(0, i), rangeGcd(i + 1, n)) === 1) ok = true;
    }
    if (ok) ans++;
  }
  return ans;
};
