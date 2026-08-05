// the candidate for a query is the subarray's mode (most frequent value, smallest on a tie); it is the
// answer iff its frequency reaches the threshold, otherwise -1. Answer offline: group queries by left
// endpoint, and for each left endpoint extend the right endpoint with insert-only frequency counting
// ties keep the smaller value). Values are coordinate-compressed so smaller compressed index = smaller
// value. Total work is the sum of extension lengths; touched buckets are reset per left endpoint
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var subarrayMajority = function (nums, queries) {
  const n = nums.length;
  // coordinate compression (sorted -> compressed index preserves order)
  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const rank = new Map();
  for (let i = 0; i < sorted.length; i++) rank.set(sorted[i], i);
  const comp = new Int32Array(n);
  for (let i = 0; i < n; i++) comp[i] = rank.get(nums[i]);

  const q = queries.length;
  const ans = new Array(q).fill(-1);
  // group query indices by left endpoint
  const byL = Array.from({ length: n }, () => []);
  for (let i = 0; i < q; i++) byL[queries[i][0]].push(i);

  const freq = new Int32Array(sorted.length);
  for (let l = 0; l < n; l++) {
    const qi = byL[l];
    if (qi.length === 0) continue;
    qi.sort((a, b) => queries[a][2 - 1] - queries[b][2 - 1]); // by r (index 1)
    let maxR = 0;
    for (const idx of qi) if (queries[idx][1] > maxR) maxR = queries[idx][1];
    let curMax = 0, modeC = -1, ptr = 0;
    const touched = [];
    for (let r = l; r <= maxR; r++) {
      const cv = comp[r];
      if (freq[cv] === 0) touched.push(cv);
      freq[cv]++;
      const nc = freq[cv];
      if (nc > curMax || (nc === curMax && cv < modeC)) { curMax = nc; modeC = cv; }
      while (ptr < qi.length && queries[qi[ptr]][1] === r) {
        const idx = qi[ptr];
        ans[idx] = curMax >= queries[idx][2] ? sorted[modeC] : -1;
        ptr++;
      }
    }
    for (const cv of touched) freq[cv] = 0;
  }
  return ans;
};
