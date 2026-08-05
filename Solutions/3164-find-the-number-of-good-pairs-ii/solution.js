// nums1[i] divisible by nums2[j]*k requires nums1[i] divisible by k; write
// v = nums1[i]/k. Then the pair is good iff v is a multiple of nums2[j]. Tally v
// frequencies, and for each distinct b in nums2 sum the frequencies of its
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
var numberOfPairs = function (nums1, nums2, k) {
  let mx = 0;
  const cnt = new Map();
  for (const a of nums1) if (a % k === 0) { const v = a / k; cnt.set(v, (cnt.get(v) || 0) + 1); if (v > mx) mx = v; }
  const freq = new Int32Array(mx + 1);
  for (const [v, c] of cnt) freq[v] = c;
  const bcnt = new Map();
  for (const b of nums2) bcnt.set(b, (bcnt.get(b) || 0) + 1);
  let ans = 0;
  for (const [b, bc] of bcnt) for (let m = b; m <= mx; m += b) ans += freq[m] * bc;
  return ans;
};
