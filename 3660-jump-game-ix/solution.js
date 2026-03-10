// can always climb to the prefix maximum. Consider the left-to-right records (strict prefix maxima) with
// increasing values V_0 < V_1 < ...: from record m you can additionally "leapfrog" to record m+1 iff some
// position beyond record m+1 holds a value below the current max V_m (jump forward onto it, then jump left
// up to the taller record). Because V grows as you absorb records, reachability from a record is a
// contiguous run; g[m] (furthest reachable record) is computed right to left. Each index's answer is the
// value of the furthest record reachable from its last record. O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var maxValue = function (nums) {
  const n = nums.length;
  const suffMin = new Float64Array(n);
  suffMin[n - 1] = nums[n - 1];
  for (let i = n - 2; i >= 0; i--) suffMin[i] = Math.min(suffMin[i + 1], nums[i]);

  // strict prefix-maximum records
  const recPos = [], recVal = [];
  let mx = -Infinity;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) { mx = nums[i]; recPos.push(i); recVal.push(nums[i]); }
  }
  const R = recPos.length;
  const g = new Int32Array(R);
  g[R - 1] = R - 1;
  for (let m = R - 2; m >= 0; m--) {
    const after = recPos[m + 1] + 1;
    const adv = after <= n - 1 && suffMin[after] < recVal[m];
    g[m] = adv ? g[m + 1] : m;
  }

  const ans = new Array(n);
  let mi = -1; // pointer into records: last record with recPos <= i
  for (let i = 0; i < n; i++) {
    if (mi + 1 < R && recPos[mi + 1] === i) mi++;
    ans[i] = recVal[g[mi]];
  }
  return ans;
};
