// all numbers have equal length. Per digit position, the pairs that differ =
/**
 * @param {number[]} nums
 * @return {number}
 */
var sumDigitDifferences = function (nums) {
  const n = nums.length;
  const strs = nums.map(x => '' + x);
  const L = strs[0].length;
  const totalPairs = n * (n - 1) / 2;
  let total = 0;
  for (let p = 0; p < L; p++) {
    const cnt = new Array(10).fill(0);
    for (const s of strs) cnt[s.charCodeAt(p) - 48]++;
    let same = 0;
    for (const c of cnt) same += c * (c - 1) / 2;
    total += totalPairs - same;
  }
  return total;
};
