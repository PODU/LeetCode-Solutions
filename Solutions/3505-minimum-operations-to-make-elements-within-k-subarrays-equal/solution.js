// making a window of size x all equal costs sum|a - median| (median minimizes L1). Compute that cost
// for every size-x window with a sliding window over Fenwick trees of counts and value-sums (find the
// median by order statistic, then cost = med*cntLE - sumLE + sumGT - med*cntGT). Then pick k
// non-overlapping windows minimizing total cost via DP: g[i][j] = min cost placing j windows in the
// first i elements = min(g[i-1][j], g[i-x][j-1] + cost[start=i-x]). O(n log n + n*k)
/**
 * @param {number[]} nums
 * @param {number} x
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, x, k) {
  const n = nums.length;
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const V = sorted.length;
  const rank = new Map(sorted.map((v, i) => [v, i + 1]));
  const cnt = new Float64Array(V + 1), sm = new Float64Array(V + 1);
  const updCnt = (i, d) => { for (; i <= V; i += i & -i) cnt[i] += d; };
  const updSum = (i, d) => { for (; i <= V; i += i & -i) sm[i] += d; };
  const preCnt = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += cnt[i]; return s; };
  const preSum = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += sm[i]; return s; };
  const LOG = Math.floor(Math.log2(V)) + 1;
  const kth = (m) => { // smallest rank with prefix count >= m
    let pos = 0, rem = m;
    for (let j = LOG; j >= 0; j--) { const np = pos + (1 << j); if (np <= V && cnt[np] < rem) { pos = np; rem -= cnt[np]; } }
    return pos + 1;
  };
  const add = (v) => { const r = rank.get(v); updCnt(r, 1); updSum(r, v); };
  const rem = (v) => { const r = rank.get(v); updCnt(r, -1); updSum(r, v > 0 ? -v : -v); };

  const winCount = n - x + 1;
  const cost = new Float64Array(winCount);
  let totalSum = 0;
  for (let i = 0; i < x; i++) { add(nums[i]); totalSum += nums[i]; }
  const m = Math.ceil(x / 2); // median is the m-th smallest
  const computeCost = () => {
    const r = kth(m);
    const medVal = sorted[r - 1];
    const cntLE = preCnt(r), sumLE = preSum(r);
    const cntGT = x - cntLE, sumGT = totalSum - sumLE;
    return medVal * cntLE - sumLE + sumGT - medVal * cntGT;
  };
  cost[0] = computeCost();
  for (let s = 1; s < winCount; s++) {
    rem(nums[s - 1]); totalSum -= nums[s - 1];
    add(nums[s + x - 1]); totalSum += nums[s + x - 1];
    cost[s] = computeCost();
  }

  // DP: g[j] over positions. g[i][j] uses first i elements
  const INF = Infinity;
  let prev = new Float64Array(n + 1); // j-1 layer, prev[i]
  for (let i = 0; i <= n; i++) prev[i] = (0 === 0 ? 0 : INF); // j=0 -> 0
  for (let j = 1; j <= k; j++) {
    const curL = new Float64Array(n + 1).fill(INF);
    for (let i = 1; i <= n; i++) {
      let best = curL[i - 1];
      if (i >= x) {
        const cand = prev[i - x] + cost[i - x];
        if (cand < best) best = cand;
      }
      curL[i] = best;
    }
    prev = curL;
  }
  return prev[n];
};
