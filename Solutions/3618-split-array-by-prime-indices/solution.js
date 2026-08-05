// elements at prime indices go to A, the rest to B; return |sum(A) - sum(B)|. Sieve prime indices up to
/**
 * @param {number[]} nums
 * @return {number}
 */
var splitArray = function (nums) {
  const n = nums.length;
  const isComposite = new Uint8Array(n); // index 0/1 are not prime
  for (let i = 2; i * i < n; i++) if (!isComposite[i]) for (let j = i * i; j < n; j += i) isComposite[j] = 1;
  let sumA = 0, sumB = 0;
  for (let i = 0; i < n; i++) {
    const prime = i >= 2 && !isComposite[i];
    if (prime) sumA += nums[i]; else sumB += nums[i];
  }
  return Math.abs(sumA - sumB);
};
