// split into nums1=[0,i), nums2=[i,j), nums3=[j,n) with 1 <= i < j < n. Beautiful iff nums1 is a
// prefix of nums2 OR nums2 is a prefix of nums3
// A) nums1 prefix of nums2: needs LCP(prefix, suffix@i) >= i and len(nums2) >= i, i.e. the Z-value
// z0[i] >= i and j >= 2i. So for a qualifying i every j in [2i, n-1] works
// B) nums2 prefix of nums3: with m = len(nums2) = j-i, needs LCP(suffix@i, suffix@(i+m)) >= m and
// union the two, subtracting the overlap where both A and j>=2i hold. O(n^2) time, O(n) memory
/**
 * @param {number[]} nums
 * @return {number}
 */
var beautifulSplits = function (nums) {
  const n = nums.length;
  if (n < 3) return 0;
  // z0[i] = LCP(nums, nums[i..])
  const z0 = new Int32Array(n);
  z0[0] = n;
  {
    let l = 0, r = 0;
    for (let i = 1; i < n; i++) {
      let z = 0;
      if (i < r) z = Math.min(r - i, z0[i - l]);
      while (i + z < n && nums[z] === nums[i + z]) z++;
      z0[i] = z;
      if (i + z > r) { l = i; r = i + z; }
    }
  }
  const z = new Int32Array(n); // reused Z-function of suffix starting at `off`
  let total = 0;
  for (let i = 1; i <= n - 2; i++) {
    const aValid = z0[i] >= i;
    let countA = 0;
    if (aValid) { const lo = 2 * i, hi = n - 1; if (lo <= hi) countA = hi - lo + 1; }
    // Z-function of nums[i .. n-1], length len
    const len = n - i;
    z[0] = len;
    {
      let l = 0, r = 0;
      for (let d = 1; d < len; d++) {
        let q = 0;
        if (d < r) q = Math.min(r - d, z[d - l]);
        while (d + q < len && nums[i + q] === nums[i + d + q]) q++;
        z[d] = q;
        if (d + q > r) { l = d; r = d + q; }
      }
    }
    let countB = 0;
    for (let m = 1; m < len; m++) {
      if (z[m] >= m) {
        const len3 = len - m; // n - j where j = i + m
        if (len3 >= m) {
          const j = i + m;
          if (!(aValid && j >= 2 * i)) countB++; // avoid double counting with A
        }
      }
    }
    total += countA + countB;
  }
  return total;
};
