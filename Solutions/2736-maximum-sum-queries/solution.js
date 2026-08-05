// offline: sort points and queries by descending nums1/x. As x drops, insert points
// so "nums2 >= y" is a prefix), storing nums1+nums2. Each query reads that prefix max
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximumSumQueries = function (nums1, nums2, queries) {
  const n = nums1.length;
  const points = [];
  for (let i = 0; i < n; i++) points.push([nums1[i], nums2[i]]);
  points.sort((a, b) => b[0] - a[0]);
  const q = queries.map((qq, i) => [qq[0], qq[1], i]);
  q.sort((a, b) => b[0] - a[0]);

  const ys = [...new Set(nums2)].sort((a, b) => a - b);
  const m = ys.length;
  const rankOf = new Map();
  ys.forEach((v, i) => rankOf.set(v, i + 1)); // 1..m ascending

  const tree = new Array(m + 1).fill(-1);
  const update = (t, val) => { for (; t <= m; t += t & -t) if (val > tree[t]) tree[t] = val; };
  const queryPrefix = (t) => { let r = -1; for (; t > 0; t -= t & -t) if (tree[t] > r) r = tree[t]; return r; };

  const ans = new Array(queries.length).fill(-1);
  let pi = 0;
  for (const [x, y, qi] of q) {
    while (pi < n && points[pi][0] >= x) {
      const [a, b] = points[pi];
      const t = m - rankOf.get(b) + 1; // higher nums2 -> smaller t (prefix)
      update(t, a + b);
      pi++;
    }
    // first index in ys with ys[idx] >= y
    let lo = 0, hi = m;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (ys[mid] >= y) hi = mid; else lo = mid + 1; }
    if (lo === m) continue; // no nums2 >= y
    const t0 = m - (lo + 1) + 1;
    ans[qi] = queryPrefix(t0);
  }
  return ans;
};
