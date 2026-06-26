// dpUp[i]/dpDown[i] = best sum ending at i having just gone up/down (or
// singleton). Predecessors need index <= i-k and smaller/larger value:
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxAlternatingSum = function (nums, k) {
  const n = nums.length;
  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const rank = new Map();
  for (let i = 0; i < sorted.length; i++) rank.set(sorted[i], i + 1);
  const M = sorted.length;
  const NEG = -Infinity;
  // bitLow: prefix max of dpDown by value rank (query values < v)
  const bitLow = new Float64Array(M + 1).fill(NEG);
  const bitHigh = new Float64Array(M + 1).fill(NEG);
  const updLow = (i, val) => { for (; i <= M; i += i & -i) if (val > bitLow[i]) bitLow[i] = val; };
  const qLow = i => { let r = NEG; for (; i > 0; i -= i & -i) if (bitLow[i] > r) r = bitLow[i]; return r; };
  const updHigh = (i, val) => { for (; i <= M; i += i & -i) if (val > bitHigh[i]) bitHigh[i] = val; };
  const qHigh = i => { let r = NEG; for (; i > 0; i -= i & -i) if (bitHigh[i] > r) r = bitHigh[i]; return r; };
  const dpUp = new Float64Array(n), dpDown = new Float64Array(n);
  let ans = -Infinity;
  for (let i = 0; i < n; i++) {
    if (i - k >= 0) {
      const j = i - k;
      const rj = rank.get(nums[j]);
      updLow(rj, dpDown[j]);
      updHigh(M + 1 - rj, dpUp[j]);
    }
    const r = rank.get(nums[i]);
    const bestDownBelow = r > 1 ? qLow(r - 1) : NEG; // dpDown[j], nums[j] < nums[i]
    const bestUpAbove = r < M ? qHigh(M - r) : NEG; // dpUp[j], nums[j] > nums[i]
    dpUp[i] = nums[i] + (bestDownBelow > 0 ? bestDownBelow : 0);
    dpDown[i] = nums[i] + (bestUpAbove > 0 ? bestUpAbove : 0);
    if (dpUp[i] > ans) ans = dpUp[i];
    if (dpDown[i] > ans) ans = dpDown[i];
  }
  return ans;
};
