// build binary palindromes once at module scope by mirroring half-patterns
// (values up to 2^16 cover nums[i] <= 5000), then binary search the nearest
var PALS = (function () {
  const set = new Set();
  for (let h = 1; h < 512; h++) {
    const b = h.toString(2);
    const r = b.split('').reverse().join('');
    const odd = parseInt(b + r.slice(1), 2);
    const even = parseInt(b + r, 2);
    if (odd <= 70000) set.add(odd);
    if (even <= 70000) set.add(even);
  }
  return Array.from(set).sort((a, b) => a - b);
})();
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minOperations = function (nums) {
  const pals = PALS;
  return nums.map(x => {
    let lo = 0, hi = pals.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pals[mid] < x) lo = mid + 1; else hi = mid;
    }
    let best = Math.abs(pals[lo] - x);
    if (lo > 0) best = Math.min(best, Math.abs(pals[lo - 1] - x));
    return best;
  });
};
