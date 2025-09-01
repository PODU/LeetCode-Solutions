// all consecutive sums share one parity: either every element has the same parity
// (take the larger of even/odd counts), or parities strictly alternate (greedy
// longest alternating-parity subsequence). O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumLength = function (nums) {
  let even = 0, odd = 0;
  for (const x of nums) (x % 2 === 0 ? even++ : odd++);
  let alt = 0, last = -1;
  for (const x of nums) { const p = x % 2; if (p !== last) { alt++; last = p; } }
  return Math.max(even, odd, alt);
};
