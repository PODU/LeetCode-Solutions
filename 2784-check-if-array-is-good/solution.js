/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isGood = function (nums) {
  const n = Math.max(...nums);
  if (nums.length !== n + 1) return false;
  const cnt = new Array(n + 1).fill(0);
  for (const x of nums) {
    if (x < 1 || x > n) return false;
    cnt[x]++;
  }
  for (let i = 1; i < n; i++) if (cnt[i] !== 1) return false;
  return cnt[n] === 2;
};
