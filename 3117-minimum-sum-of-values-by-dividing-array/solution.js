// must equal andValues[j]; minimize the sum of each segment's last element
// form a contiguous range found by binary search over a sparse table; a segment
// tree gives the min of nums[e]+dp[e+1][j+1] over that range. O(m*n*log^2 n)
/**
 * @param {number[]} nums
 * @param {number[]} andValues
 * @return {number}
 */
var minimumValueSum = function (nums, andValues) {
  const n = nums.length, m = andValues.length, INF = Infinity;
  const LOG = Math.max(1, Math.floor(Math.log2(n)) + 1);
  const sp = [nums.slice()];
  for (let k = 1; k < LOG; k++) {
    const prev = sp[k - 1], cur = new Array(n);
    for (let i = 0; i + (1 << k) <= n; i++) cur[i] = prev[i] & prev[i + (1 << (k - 1))];
    sp.push(cur);
  }
  const rangeAnd = (l, r) => {
    let res = -1, len = r - l + 1, i = l;
    for (let k = LOG - 1; k >= 0; k--) if ((1 << k) <= len) { res &= sp[k][i]; i += (1 << k); len -= (1 << k); }
    return res;
  };
  let nextDP = new Array(n + 1).fill(INF);
  nextDP[n] = 0;
  for (let j = m - 1; j >= 0; j--) {
    const target = andValues[j];
    let size = 1; while (size < n) size <<= 1;
    const seg = new Array(2 * size).fill(INF);
    for (let e = 0; e < n; e++) seg[size + e] = nextDP[e + 1] === INF ? INF : nums[e] + nextDP[e + 1];
    for (let i = size - 1; i >= 1; i--) seg[i] = Math.min(seg[2 * i], seg[2 * i + 1]);
    const query = (l, r) => {
      if (l > r) return INF;
      let res = INF; l += size; r += size + 1;
      while (l < r) { if (l & 1) res = Math.min(res, seg[l++]); if (r & 1) res = Math.min(res, seg[--r]); l >>= 1; r >>= 1; }
      return res;
    };
    const curDP = new Array(n + 1).fill(INF);
    for (let i = 0; i < n; i++) {
      // first e >= i with AND(i..e) <= target
      let a = i, b = n - 1, loE = n;
      while (a <= b) { const mid = (a + b) >> 1; if (rangeAnd(i, mid) <= target) { loE = mid; b = mid - 1; } else a = mid + 1; }
      if (loE === n || rangeAnd(i, loE) !== target) continue;
      a = i; b = n - 1; let ltE = n;
      while (a <= b) { const mid = (a + b) >> 1; if (rangeAnd(i, mid) < target) { ltE = mid; b = mid - 1; } else a = mid + 1; }
      curDP[i] = query(loE, ltE - 1);
    }
    nextDP = curDP;
  }
  return nextDP[0] === INF ? -1 : nextDP[0];
};
