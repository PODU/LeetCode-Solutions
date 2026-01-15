// remainder 0. Then build the lexicographically smallest permutation greedily: at each step try candidate
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var concatenatedDivisibility = function (nums, k) {
  const n = nums.length;
  const rmod = new Array(n), pmod = new Array(n);
  for (let i = 0; i < n; i++) {
    rmod[i] = nums[i] % k;
    let p = 1, x = nums[i];
    while (x > 0) { p = (p * 10) % k; x = Math.floor(x / 10); }
    pmod[i] = p; // 10^(digits) % k
  }
  const full = (1 << n) - 1;
  // feasible[mask*k + rem]: from used-set mask with current remainder rem, can we finish divisible by k
  const feasible = new Int8Array((1 << n) * k);
  for (let mask = full; mask >= 0; mask--) {
    for (let rem = 0; rem < k; rem++) {
      if (mask === full) { feasible[mask * k + rem] = (rem === 0) ? 1 : 0; continue; }
      let ok = 0;
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) continue;
        const nr = (rem * pmod[i] + rmod[i]) % k;
        if (feasible[(mask | (1 << i)) * k + nr]) { ok = 1; break; }
      }
      feasible[mask * k + rem] = ok;
    }
  }
  if (!feasible[0]) return [];
  // order candidate indices by value ascending (then index) for lexicographically smallest list
  const order = [...Array(n).keys()].sort((a, b) => nums[a] - nums[b] || a - b);
  const result = [];
  let mask = 0, rem = 0;
  for (let step = 0; step < n; step++) {
    for (const i of order) {
      if (mask & (1 << i)) continue;
      const nr = (rem * pmod[i] + rmod[i]) % k;
      if (feasible[(mask | (1 << i)) * k + nr]) {
        result.push(nums[i]);
        mask |= (1 << i);
        rem = nr;
        break;
      }
    }
  }
  return result;
};
