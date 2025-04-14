// for each value's position list, slide a window; deletions needed between two
// positions = span - count. Keep <= k, maximize count. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestEqualSubarray = function (nums, k) {
  const pos = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (!pos.has(nums[i])) pos.set(nums[i], []);
    pos.get(nums[i]).push(i);
  }
  let best = 0;
  for (const arr of pos.values()) {
    let l = 0;
    for (let r = 0; r < arr.length; r++) {
      while (arr[r] - arr[l] - (r - l) > k) l++;
      if (r - l + 1 > best) best = r - l + 1;
    }
  }
  return best;
};
