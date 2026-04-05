// f(l,r) = distinctEven - distinctOdd of nums[l..r] = sum of +-1 over
// l in [prev[r]+1 .. r] (segment tree, lazy). Adjacent f(l) differ by <=1,
// in [0..r] -> longest balanced ending at r. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestBalanced = function (nums) {
  const n = nums.length;
  let sz = 1;
  while (sz < n) sz <<= 1;
  const mn = new Int32Array(2 * sz);
  const mx = new Int32Array(2 * sz);
  const lz = new Int32Array(2 * sz);

  function update(x, nl, nr, l, r, d) {
    if (r < nl || nr < l) return;
    if (l <= nl && nr <= r) { mn[x] += d; mx[x] += d; lz[x] += d; return; }
    const a = x << 1, b = a | 1, e = lz[x];
    if (e !== 0) {
      mn[a] += e; mx[a] += e; lz[a] += e;
      mn[b] += e; mx[b] += e; lz[b] += e;
      lz[x] = 0;
    }
    const mid = (nl + nr) >> 1;
    update(a, nl, mid, l, r, d);
    update(b, mid + 1, nr, l, r, d);
    mn[x] = mn[a] < mn[b] ? mn[a] : mn[b];
    mx[x] = mx[a] > mx[b] ? mx[a] : mx[b];
  }
  function query(x, nl, nr, r) {
    if (nl > r || mn[x] > 0 || mx[x] < 0) return -1;
    if (nl === nr) return nl;
    const a = x << 1, b = a | 1, e = lz[x];
    if (e !== 0) {
      mn[a] += e; mx[a] += e; lz[a] += e;
      mn[b] += e; mx[b] += e; lz[b] += e;
      lz[x] = 0;
    }
    const mid = (nl + nr) >> 1;
    const lf = query(a, nl, mid, r);
    if (lf !== -1) return lf;
    return query(b, mid + 1, nr, r);
  }

  const last = new Int32Array(100001).fill(-1);
  let ans = 0;
  for (let r = 0; r < n; r++) {
    const v = nums[r];
    const s = (v & 1) === 0 ? 1 : -1;
    update(1, 0, sz - 1, last[v] + 1, r, s);
    last[v] = r;
    const l = query(1, 0, sz - 1, r);
    if (l !== -1 && r - l + 1 > ans) ans = r - l + 1;
  }
  return ans;
};
