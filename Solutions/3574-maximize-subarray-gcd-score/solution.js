// doubling only adds factors of 2, so the odd part of a subarray's GCD is fixed; the power of two in the
// minimum valuation (each doubled at most once) raises the GCD's power of two by exactly one, doubling
// count of minimum-valuation elements is <= k. Enumerate all subarrays in O(n^2), tracking running gcd,
// the minimum valuation and how many elements attain it
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxGCDScore = function (nums, k) {
  const n = nums.length;
  const val = new Int32Array(n); // 2-adic valuation of each element
  for (let i = 0; i < n; i++) {
    let x = nums[i], e = 0;
    while ((x & 1) === 0) { x >>= 1; e++; }
    val[i] = e;
  }
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let g = 0, minV = Infinity, cntMin = 0;
    for (let j = i; j < n; j++) {
      g = gcd(g, nums[j]);
      if (val[j] < minV) { minV = val[j]; cntMin = 1; }
      else if (val[j] === minV) cntMin++;
      const len = j - i + 1;
      const base = len * g;
      if (base > ans) ans = base;
      if (cntMin <= k) { const enh = len * (2 * g); if (enh > ans) ans = enh; }
    }
  }
  return ans;
};
