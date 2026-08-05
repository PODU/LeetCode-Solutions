// alice takes either all single-digit or all double-digit numbers; she wins iff
// one group's sum strictly exceeds the other, i.e. the two sums differ. O(n)
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canAliceWin = function (nums) {
  let s1 = 0, s2 = 0;
  for (const x of nums) { if (x < 10) s1 += x; else s2 += x; }
  return s1 !== s2;
};
