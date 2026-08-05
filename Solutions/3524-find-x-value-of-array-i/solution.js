// removing a non-overlapping prefix and suffix and keeping the array non-empty leaves an arbitrary
// the right end j: keep freq[r] = number of subarrays ending at j-1 with product ≡ r. Extending by
// nums[j] maps residue r -> (r*v)%k, and nums[j] alone starts a new subarray. Accumulate into result
// O(n*k), k <= 5
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var resultArray = function (nums, k) {
  const result = new Array(k).fill(0);
  let freq = new Array(k).fill(0);
  for (let j = 0; j < nums.length; j++) {
    const v = nums[j] % k;
    const nf = new Array(k).fill(0);
    for (let r = 0; r < k; r++) if (freq[r]) nf[(r * v) % k] += freq[r];
    nf[v]++; // the single-element subarray [j]
    for (let r = 0; r < k; r++) result[r] += nf[r];
    freq = nf;
  }
  return result;
};
