/**
 * @param {number[]} nums
 * @return {boolean}
 */
var splitArraySameAverage = function(nums) {
  const n = nums.length;
  if (n === 1) return false;
  const total = nums.reduce((a, b) => a + b, 0);

  // quick feasibility: some k in [1, n/2] must yield an integer target sum
  let possible = false;
  for (let k = 1; k <= (n >> 1); k++) {
    if ((total * k) % n === 0) { possible = true; break; }
  }
  if (!possible) return false;

  // sums[k] = Set of achievable sums using exactly k elements
  const sums = [];
  for (let k = 0; k <= (n >> 1); k++) sums.push(new Set());
  sums[0].add(0);

  for (const num of nums) {
    for (let k = Math.min(n >> 1, sums.length - 1); k >= 1; k--) {
      for (const s of sums[k - 1]) sums[k].add(s + num);
    }
  }

  for (let k = 1; k <= (n >> 1); k++) {
    if ((total * k) % n !== 0) continue;
    if (sums[k].has((total * k) / n)) return true;
  }
  return false;
};
