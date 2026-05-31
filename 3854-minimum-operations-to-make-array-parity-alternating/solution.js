// two parity patterns; cost = #wrong-parity elements. For each optimal
// pattern the flipped elements independently become v-1 or v+1: sort them
// and try every "small ones go +1 / large ones go -1" split, tracking range
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var makeParityAlternating = function (nums) {
  const n = nums.length;
  const par = v => ((v % 2) + 2) % 2;
  const evalPattern = startPar => {
    let cost = 0;
    const flex = [];
    let fMin = Infinity, fMax = -Infinity;
    for (let i = 0; i < n; i++) {
      const want = (startPar + i) % 2;
      if (par(nums[i]) !== want) { cost++; flex.push(nums[i]); }
      else { if (nums[i] < fMin) fMin = nums[i]; if (nums[i] > fMax) fMax = nums[i]; }
    }
    return { cost, flex, fMin, fMax };
  };
  const range = ({ flex, fMin, fMax }) => {
    const m = flex.length;
    if (m === 0) return fMax - fMin;
    flex.sort((a, b) => a - b);
    const sufMin = new Float64Array(m + 1).fill(Infinity);
    const sufMax = new Float64Array(m + 1).fill(-Infinity);
    for (let i = m - 1; i >= 0; i--) {
      sufMin[i] = Math.min(sufMin[i + 1], flex[i] - 1);
      sufMax[i] = Math.max(sufMax[i + 1], flex[i] - 1);
    }
    let best = Infinity;
    let pMin = Infinity, pMax = -Infinity;
    for (let t = 0; t <= m; t++) {
      // first t as +1: pMin/pMax updated below after use for split t
      const lo = Math.min(fMin, pMin, sufMin[t]);
      const hi = Math.max(fMax, pMax, sufMax[t]);
      best = Math.min(best, hi - lo);
      if (t < m) {
        pMin = Math.min(pMin, flex[t] + 1);
        pMax = Math.max(pMax, flex[t] + 1);
      }
    }
    return best;
  };
  const A = evalPattern(0), B = evalPattern(1);
  const cost = Math.min(A.cost, B.cost);
  let r = Infinity;
  if (A.cost === cost) r = Math.min(r, range(A));
  if (B.cost === cost) r = Math.min(r, range(B));
  return [cost, r];
};
