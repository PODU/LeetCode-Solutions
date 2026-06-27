// only adjacent steps matter (direct jumps telescope, all costs >= 0);
// boundary crossing costs 1 when the closest-neighbor edge points that way,
// else the gap. Prefix sums of forward/backward step costs. O(n + q)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var minCost = function (nums, queries) {
  const n = nums.length;
  const closest = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    if (i === 0) closest[i] = 1;
    else if (i === n - 1) closest[i] = n - 2;
    else {
      const dl = nums[i] - nums[i - 1], dr = nums[i + 1] - nums[i];
      closest[i] = dl <= dr ? i - 1 : i + 1;
    }
  }
  const fwd = new Float64Array(n); // cost crossing boundary i (i -> i+1)
  const bwd = new Float64Array(n); // cost crossing boundary i (i+1 -> i)
  for (let i = 0; i + 1 < n; i++) {
    const gap = nums[i + 1] - nums[i];
    fwd[i] = closest[i] === i + 1 ? Math.min(1, gap) : gap;
    bwd[i] = closest[i + 1] === i ? Math.min(1, gap) : gap;
  }
  const pf = new Float64Array(n + 1), pb = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pf[i + 1] = pf[i] + fwd[i];
    pb[i + 1] = pb[i] + bwd[i];
  }
  return queries.map(([l, r]) => {
    if (l === r) return 0;
    if (l < r) return pf[r] - pf[l];
    return pb[l] - pb[r];
  });
};
