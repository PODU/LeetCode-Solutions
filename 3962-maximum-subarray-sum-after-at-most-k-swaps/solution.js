// smallest) + (s largest outside). V(s) is concave (marginal b_s - a_s with
// b decreasing, a increasing), so track the optimal s incrementally while
// OUT multisets; per-left OUT is a copied full-array Fenwick. O(n^2 log n)
// worst, ~O(n^2) amortized
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSum = function (nums, k) {
  const n = nums.length;
  const vals = [...new Set(nums)].sort((a, b) => a - b);
  const M = vals.length;
  const rank = new Map();
  vals.forEach((v, i) => rank.set(v, i + 1)); // 1-based
  const rk = new Int32Array(n);
  for (let i = 0; i < n; i++) rk[i] = rank.get(nums[i]);
  let LOG = 0;
  while ((1 << (LOG + 1)) <= M) LOG++;
  const fullCnt = new Int32Array(M + 1);
  const fullSum = new Float64Array(M + 1);
  const add = (cnt, sum, r, c, v) => {
    for (; r <= M; r += r & -r) { cnt[r] += c; sum[r] += v; }
  };
  for (let i = 0; i < n; i++) add(fullCnt, fullSum, rk[i], 1, nums[i]);
  const inCnt = new Int32Array(M + 1);
  const inSum = new Float64Array(M + 1);
  const outCnt = new Int32Array(M + 1);
  const outSum = new Float64Array(M + 1);
  let lastVal = 0;
  const smallSum = (cnt, sum, s) => {
    let pos = 0, rem = s, acc = 0;
    for (let b = LOG; b >= 0; b--) {
      const nxt = pos + (1 << b);
      if (nxt <= M && cnt[nxt] < rem) {
        pos = nxt;
        rem -= cnt[nxt];
        acc += sum[nxt];
      }
    }
    lastVal = vals[pos]; // pos is 0-based index of the value at rank pos+1
    return acc + rem * vals[pos];
  };
  const kthVal = (cnt, s) => {
    let pos = 0, rem = s;
    for (let b = LOG; b >= 0; b--) {
      const nxt = pos + (1 << b);
      if (nxt <= M && cnt[nxt] < rem) {
        pos = nxt;
        rem -= cnt[nxt];
      }
    }
    return vals[pos];
  };
  let total = 0;
  for (const v of nums) total += v;
  let ans = -Infinity;
  for (let i = 0; i < n; i++) {
    inCnt.fill(0); inSum.fill(0);
    outCnt.set(fullCnt); outSum.set(fullSum);
    let sumWin = 0, outTotal = total;
    let s = 0;
    for (let j = i; j < n; j++) {
      add(inCnt, inSum, rk[j], 1, nums[j]);
      add(outCnt, outSum, rk[j], -1, -nums[j]);
      sumWin += nums[j];
      outTotal -= nums[j];
      const len = j - i + 1, outSize = n - len;
      const smax = Math.min(k, len, outSize);
      if (s > smax) s = smax;
      while (s < smax) {
        const a = kthVal(inCnt, s + 1);
        const b = kthVal(outCnt, outSize - s); // (s+1)-th largest
        if (b - a > 0) s++;
        else break;
      }
      while (s > 0) {
        const a = kthVal(inCnt, s);
        const b = kthVal(outCnt, outSize - s + 1); // s-th largest
        if (b - a <= 0) s--;
        else break;
      }
      let v = sumWin;
      if (s > 0) {
        v -= smallSum(inCnt, inSum, s);
        v += outTotal - smallSum(outCnt, outSum, outSize - s);
      }
      if (v > ans) ans = v;
    }
  }
  return ans;
};
