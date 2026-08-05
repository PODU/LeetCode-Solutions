// for each start, extend right tracking first-seen values; balance = distinct
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestBalanced = function (nums) {
  const n = nums.length;
  const cnt = new Int32Array(100001);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let bal = 0;
    const touched = [];
    for (let j = i; j < n; j++) {
      const v = nums[j];
      if (cnt[v] === 0) { bal += (v & 1) === 0 ? 1 : -1; touched.push(v); }
      cnt[v]++;
      if (bal === 0 && j - i + 1 > ans) ans = j - i + 1;
    }
    for (const v of touched) cnt[v] = 0;
  }
  return ans;
};
