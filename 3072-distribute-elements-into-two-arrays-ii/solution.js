// greaterCount(arr, v) = how many elements of arr are strictly greater than v
// maintain two Fenwick trees over compressed values counting occurrences in each
// then arr1). O(n log n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var resultArray = function (nums) {
  const n = nums.length;
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map();
  sorted.forEach((v, i) => rank.set(v, i + 1)); // 1-indexed
  const M = sorted.length;
  const mkBIT = () => new Int32Array(M + 1);
  const add = (bit, i) => { for (; i <= M; i += i & -i) bit[i]++; };
  const sum = (bit, i) => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
  const b1 = mkBIT(), b2 = mkBIT();
  let s1 = 0, s2 = 0; // sizes
  const a = [nums[0]], b = [nums[1]];
  add(b1, rank.get(nums[0])); s1++;
  add(b2, rank.get(nums[1])); s2++;
  for (let i = 2; i < n; i++) {
    const r = rank.get(nums[i]);
    const g1 = s1 - sum(b1, r); // strictly greater in arr1
    const g2 = s2 - sum(b2, r);
    if (g1 > g2 || (g1 === g2 && s1 <= s2)) { a.push(nums[i]); add(b1, r); s1++; }
    else { b.push(nums[i]); add(b2, r); s2++; }
  }
  return a.concat(b);
};
