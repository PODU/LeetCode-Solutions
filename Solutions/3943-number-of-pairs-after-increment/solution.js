// sqrt decomposition on nums2 with a per-block open-addressing hash table
// (raw value -> count) plus a lazy add per block. Range add: full blocks
// bump lazy; edge blocks update raw values and their hash counts in place
// (tombstoned deletes, table rebuilt when crowded). Count query: per block,
// per distinct nums1 value (<=5), one O(1) probe for tot - v - lazy
// O(q1 * B + q2 * (n/B) * 5) with B = 256
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var numberOfPairs = function (nums1, nums2, queries) {
  const n = nums2.length;
  const B = 256, CAP = 1024, MASK = CAP - 1;
  const nb = Math.ceil(n / B);
  const raw = new Float64Array(n);
  for (let i = 0; i < n; i++) raw[i] = nums2[i];
  const lazy = new Float64Array(nb);
  const keys = new Float64Array(nb * CAP).fill(-1);
  const hcnt = new Int32Array(nb * CAP);
  const used = new Int32Array(nb); // slots occupied incl. tombstones
  const hash = (k) => Math.imul((k % 16777216) | 0, 2654435761) >>> 22;
  const inc = (b, k) => {
    const base = b * CAP;
    let h = hash(k);
    for (;;) {
      const idx = base + h;
      if (keys[idx] === k) { hcnt[idx]++; return; }
      if (keys[idx] === -1) { keys[idx] = k; hcnt[idx] = 1; used[b]++; return; }
      h = (h + 1) & MASK;
    }
  };
  const dec = (b, k) => {
    const base = b * CAP;
    let h = hash(k);
    for (;;) {
      const idx = base + h;
      if (keys[idx] === k) { hcnt[idx]--; return; }
      h = (h + 1) & MASK;
    }
  };
  const get = (b, k) => {
    if (k < 1) return 0;
    const base = b * CAP;
    let h = hash(k);
    for (;;) {
      const idx = base + h;
      if (keys[idx] === k) return hcnt[idx];
      if (keys[idx] === -1) return 0;
      h = (h + 1) & MASK;
    }
  };
  const rebuild = (b) => {
    const base = b * CAP;
    keys.fill(-1, base, base + CAP);
    hcnt.fill(0, base, base + CAP);
    used[b] = 0;
    const lo = b * B, hi = Math.min(n, lo + B);
    for (let i = lo; i < hi; i++) inc(b, raw[i]);
  };
  for (let b = 0; b < nb; b++) rebuild(b);
  const applyEdge = (b, l, r, val) => {
    for (let i = l; i <= r; i++) {
      dec(b, raw[i]);
      raw[i] += val;
      inc(b, raw[i]);
    }
    if (used[b] > 640) rebuild(b);
  };
  const uniq = [], w = [];
  for (const v of nums1) {
    const j = uniq.indexOf(v);
    if (j === -1) { uniq.push(v); w.push(1); } else w[j]++;
  }
  const m1 = uniq.length;
  const ans = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const x = q[1], y = q[2], val = q[3];
      const bx = Math.floor(x / B), by = Math.floor(y / B);
      if (bx === by) {
        applyEdge(bx, x, y, val);
      } else {
        applyEdge(bx, x, (bx + 1) * B - 1, val);
        for (let b = bx + 1; b < by; b++) lazy[b] += val;
        applyEdge(by, by * B, y, val);
      }
    } else {
      const tot = q[1];
      let c = 0;
      for (let j = 0; j < m1; j++) {
        const target = tot - uniq[j], wj = w[j];
        for (let b = 0; b < nb; b++) {
          const g = get(b, target - lazy[b]);
          if (g > 0) c += wj * g;
        }
      }
      ans.push(c);
    }
  }
  return ans;
};
