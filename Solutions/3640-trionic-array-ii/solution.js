// A trionic subarray is up-run, down-run, up-run. The middle down-run must start at a peak (a local max,
// so there is an increase before it) and end at a valley (a local min, an increase after it); interior
// positions of a decreasing run can be neither, so each qualifying maximal decreasing run [a,b] gives
// exactly one candidate with p = a, q = b. To maximize the sum we extend left along the increasing run
// ending at a-1 (best increasing-run sum ending there, incEnd) and right along the increasing run starting
// O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSumTrionic = function (nums) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
  const incEnd = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    incEnd[i] = (i > 0 && nums[i - 1] < nums[i]) ? nums[i] + Math.max(incEnd[i - 1], 0) : nums[i];
  }
  // best sum of a strictly increasing run starting at i (length >= 1)
  const incStart = new Float64Array(n);
  for (let i = n - 1; i >= 0; i--) {
    incStart[i] = (i < n - 1 && nums[i] < nums[i + 1]) ? nums[i] + Math.max(incStart[i + 1], 0) : nums[i];
  }

  let best = -Infinity;
  for (let a = 1; a <= n - 3; a++) {
    // a must be a peak: increase before, decrease after
    if (!(nums[a - 1] < nums[a] && nums[a] > nums[a + 1])) continue;
    let b = a;
    while (b < n - 1 && nums[b] > nums[b + 1]) b++;
    if (b <= n - 2 && nums[b] < nums[b + 1]) {
      const mid = prefix[b + 1] - prefix[a];
      const cand = incEnd[a - 1] + mid + incStart[b + 1];
      if (cand > best) best = cand;
    }
  }
  return best;
};
