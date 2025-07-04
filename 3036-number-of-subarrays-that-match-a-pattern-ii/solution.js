// is exactly an occurrence of `pattern` in s. Count occurrences via KMP. O(n+m)
/**
 * @param {number[]} nums
 * @param {number[]} pattern
 * @return {number}
 */
var countMatchingSubarrays = function (nums, pattern) {
  const n = nums.length, m = pattern.length;
  const s = new Int8Array(n - 1);
  for (let i = 0; i + 1 < n; i++) s[i] = Math.sign(nums[i + 1] - nums[i]);
  const lps = new Int32Array(m);
  for (let i = 1, len = 0; i < m;) {
    if (pattern[i] === pattern[len]) lps[i++] = ++len;
    else if (len) len = lps[len - 1];
    else lps[i++] = 0;
  }
  let count = 0;
  for (let i = 0, j = 0; i < s.length;) {
    if (s[i] === pattern[j]) { i++; j++; if (j === m) { count++; j = lps[j - 1]; } }
    else if (j) j = lps[j - 1];
    else i++;
  }
  return count;
};
