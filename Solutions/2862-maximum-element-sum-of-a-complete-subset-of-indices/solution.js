/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumSum = function (nums) {
  const n = nums.length;
  const core = (x) => {
    let c = 1;
    for (let d = 2; d * d <= x; d++) {
      let cnt = 0;
      while (x % d === 0) { x = Math.floor(x / d); cnt++; }
      if (cnt % 2 === 1) c *= d;
    }
    return c * x;
  };
  const groups = new Map();
  let best = 0;
  for (let i = 1; i <= n; i++) {
    const cr = core(i);
    const s = (groups.get(cr) || 0) + nums[i - 1];
    groups.set(cr, s);
    if (s > best) best = s;
  }
  return best;
};
