// feasible iff all residues mod k match in the range (prefix count of
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var minOperations = function (nums, k, queries) {
  const n = nums.length;
  // residue break prefix: brk[i] = #positions p in [1..i) with res[p] != res[p-1]
  const brk = new Int32Array(n);
  for (let i = 1; i < n; i++) brk[i] = brk[i - 1] + ((nums[i] % k) !== (nums[i - 1] % k) ? 1 : 0);
  // coordinate compress
  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const rank = new Map();
  for (let i = 0; i < sorted.length; i++) rank.set(sorted[i], i);
  const M = sorted.length;
  const MAXN = (n + 1) * 18 + 10;
  const lc = new Int32Array(MAXN), rc = new Int32Array(MAXN);
  const ct = new Int32Array(MAXN);
  const sm = new Float64Array(MAXN);
  let tot = 0;
  const roots = new Int32Array(n + 1);
  function insert(prev, nl, nr, pos, val) {
    const cur = ++tot;
    lc[cur] = lc[prev]; rc[cur] = rc[prev];
    ct[cur] = ct[prev] + 1; sm[cur] = sm[prev] + val;
    if (nl === nr) return cur;
    const mid = (nl + nr) >> 1;
    if (pos <= mid) lc[cur] = insert(lc[prev], nl, mid, pos, val);
    else rc[cur] = insert(rc[prev], mid + 1, nr, pos, val);
    return cur;
  }
  for (let i = 0; i < n; i++) {
    roots[i + 1] = insert(roots[i], 0, M - 1, rank.get(nums[i]), nums[i]);
  }
  function kth(rl, rr, nl, nr, m) {
    let acc = 0;
    while (nl !== nr) {
      const mid = (nl + nr) >> 1;
      const cLeft = ct[lc[rr]] - ct[lc[rl]];
      if (m <= cLeft) { rl = lc[rl]; rr = lc[rr]; nr = mid; }
      else {
        acc += sm[lc[rr]] - sm[lc[rl]];
        m -= cLeft;
        rl = rc[rl]; rr = rc[rr]; nl = mid + 1;
      }
    }
    const val = sorted[nl];
    acc += m * val;
    return [val, acc];
  }
  const ans = new Array(queries.length);
  for (let qi = 0; qi < queries.length; qi++) {
    const l = queries[qi][0], r = queries[qi][1];
    if (l === r) { ans[qi] = 0; continue; }
    if (brk[r] - brk[l] !== 0) { ans[qi] = -1; continue; }
    const len = r - l + 1;
    const m = (len + 1) >> 1;
    const [med, S1] = kth(roots[l], roots[r + 1], 0, M - 1, m);
    ans[qi] = { med, S1, len, m, l, r };
  }
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  for (let qi = 0; qi < queries.length; qi++) {
    const a = ans[qi];
    if (typeof a === 'number') continue;
    const { med, S1, len, m, l, r } = a;
    const Stot = pre[r + 1] - pre[l];
    const cost = (m * med - S1) + ((Stot - S1) - (len - m) * med);
    ans[qi] = cost / k;
  }
  return ans;
};
