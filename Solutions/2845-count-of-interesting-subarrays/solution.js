// (pre[r]-pre[l]) % modulo == k; count matching prefixes via a frequency map. O(n)
/**
 * @param {number[]} nums
 * @param {number} modulo
 * @param {number} k
 * @return {number}
 */
var countInterestingSubarrays = function (nums, modulo, k) {
  const freq = new Map();
  freq.set(0, 1);
  let pre = 0, count = 0;
  for (const x of nums) {
    if (x % modulo === k) pre++;
    const cur = pre % modulo;
    const need = ((cur - k) % modulo + modulo) % modulo;
    count += freq.get(need) || 0;
    freq.set(cur, (freq.get(cur) || 0) + 1);
  }
  return count;
};
