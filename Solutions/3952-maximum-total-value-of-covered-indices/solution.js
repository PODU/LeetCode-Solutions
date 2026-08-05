// count once, so only injective assignments matter; within a maximal run of
// tokens [a..b], injectivity forces a shifted prefix -> covered set is
/**
 * @param {number[]} nums
 * @param {string} s
 * @return {number}
 */
var maxTotal = function (nums, s) {
  const n = nums.length;
  let ans = 0;
  let i = 0;
  while (i < n) {
    if (s[i] !== '1') { i++; continue; }
    let j = i;
    while (j + 1 < n && s[j + 1] === '1') j++;
    if (i === 0) {
      for (let t = i; t <= j; t++) ans += nums[t];
    } else {
      let sum = 0, mn = Infinity;
      for (let t = i - 1; t <= j; t++) {
        sum += nums[t];
        if (nums[t] < mn) mn = nums[t];
      }
      ans += sum - mn;
    }
    i = j + 1;
  }
  return ans;
};
