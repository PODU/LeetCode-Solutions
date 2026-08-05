// once, to its smallest prime factor. Scan right to left keeping the running upper bound; if
// nums[i] exceeds it, reduce to spf(nums[i]); if that still exceeds the bound, it's -1
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let M = 0;
  for (const v of nums) if (v > M) M = v;
  const spf = new Int32Array(M + 1);
  for (let i = 2; i <= M; i++) {
    if (spf[i] === 0) { for (let j = i; j <= M; j += i) if (spf[j] === 0) spf[j] = i; }
  }
  const n = nums.length;
  let prev = nums[n - 1], ops = 0;
  for (let i = n - 2; i >= 0; i--) {
    if (nums[i] <= prev) { prev = nums[i]; continue; }
    const reduced = spf[nums[i]]; // smallest prime factor (== nums[i] if prime)
    if (reduced <= prev) { ops++; prev = reduced; }
    else return -1;
  }
  return ops;
};
