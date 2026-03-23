// we need the k largest values (max-min) over all distinct subarrays, summed. Shrinking a subarray never increases
// max-min (max can only drop, min can only rise), so every subinterval's value is <= its parents' values. Hence a
// one-shorter children [l+1, r] and [l, r-1], pops intervals in non-increasing value order. Pop k of them (dedup by
// (l,r)) and sum. Range max/min come from sparse tables. O(n log n + k log k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxTotalValue = function (nums, k) {
  const n = nums.length;
  const LOG = Math.max(1, 32 - Math.clz32(n));
  const mx = [Int32Array.from(nums)], mn = [Int32Array.from(nums)];
  for (let j = 1; j < LOG; j++) {
    const len = 1 << j, prevMx = mx[j - 1], prevMn = mn[j - 1];
    const curMx = new Int32Array(n), curMn = new Int32Array(n);
    for (let i = 0; i + len <= n; i++) {
      const a = i + (len >> 1);
      curMx[i] = Math.max(prevMx[i], prevMx[a]);
      curMn[i] = Math.min(prevMn[i], prevMn[a]);
    }
    mx.push(curMx); mn.push(curMn);
  }
  const LOGT = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) LOGT[i] = LOGT[i >> 1] + 1;
  const rangeVal = (l, r) => {
    const j = LOGT[r - l + 1], len = 1 << j;
    const hi = Math.max(mx[j][l], mx[j][r - len + 1]);
    const lo = Math.min(mn[j][l], mn[j][r - len + 1]);
    return hi - lo;
  };

  const heapV = [], heapL = [], heapR = [];
  const push = (v, l, r) => {
    let i = heapV.length;
    heapV.push(v); heapL.push(l); heapR.push(r);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heapV[p] >= heapV[i]) break;
      [heapV[p], heapV[i]] = [heapV[i], heapV[p]];
      [heapL[p], heapL[i]] = [heapL[i], heapL[p]];
      [heapR[p], heapR[i]] = [heapR[i], heapR[p]];
      i = p;
    }
  };
  const pop = () => {
    const sz = heapV.length - 1;
    const res = [heapV[0], heapL[0], heapR[0]];
    heapV[0] = heapV[sz]; heapL[0] = heapL[sz]; heapR[0] = heapR[sz];
    heapV.pop(); heapL.pop(); heapR.pop();
    let i = 0;
    while (true) {
      let l = 2 * i + 1, rr = 2 * i + 2, big = i;
      if (l < sz && heapV[l] > heapV[big]) big = l;
      if (rr < sz && heapV[rr] > heapV[big]) big = rr;
      if (big === i) break;
      [heapV[big], heapV[i]] = [heapV[i], heapV[big]];
      [heapL[big], heapL[i]] = [heapL[i], heapL[big]];
      [heapR[big], heapR[i]] = [heapR[i], heapR[big]];
      i = big;
    }
    return res;
  };

  const seen = new Set();
  const keyOf = (l, r) => l * (n + 1) + r;
  push(rangeVal(0, n - 1), 0, n - 1);
  seen.add(keyOf(0, n - 1));
  let total = 0;
  for (let cnt = 0; cnt < k; cnt++) {
    const [v, l, r] = pop();
    total += v;
    if (l + 1 <= r) {
      const key = keyOf(l + 1, r);
      if (!seen.has(key)) { seen.add(key); push(rangeVal(l + 1, r), l + 1, r); }
    }
    if (l <= r - 1) {
      const key = keyOf(l, r - 1);
      if (!seen.has(key)) { seen.add(key); push(rangeVal(l, r - 1), l, r - 1); }
    }
  }
  return total;
};
