// bads of different values; a leftover bad needs a good partner j with
// nums[j] != v and forbidden[j] != v. Answer = max(ceil(k/2), M) with
/**
 * @param {number[]} nums
 * @param {number[]} forbidden
 * @return {number}
 */
var minSwaps = function (nums, forbidden) {
  const n = nums.length;
  const badCnt = new Map();
  let k = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] === forbidden[i]) {
      k++;
      badCnt.set(nums[i], (badCnt.get(nums[i]) || 0) + 1);
    }
  }
  if (k === 0) return 0;
  let M = 0, V = -1;
  for (const [v, c] of badCnt) if (c > M) { M = c; V = v; }
  // (a good index cannot have nums[j] == forbidden[j], so no overlap term)
  let G = 0;
  const aM = new Map(), bM = new Map();
  for (let j = 0; j < n; j++) {
    if (nums[j] === forbidden[j]) continue;
    G++;
    aM.set(nums[j], (aM.get(nums[j]) || 0) + 1);
    bM.set(forbidden[j], (bM.get(forbidden[j]) || 0) + 1);
  }
  const partnersFor = v => G - (aM.get(v) || 0) - (bM.get(v) || 0);
  if (2 * M > k) {
    const leftover = 2 * M - k;
    if (partnersFor(V) < leftover) return -1;
    return M;
  }
  if (k % 2 === 0) return k / 2;
  // k odd with M <= k/2 forces >= 3 distinct bad values, so some pair of
  return (k + 1) / 2;
};
