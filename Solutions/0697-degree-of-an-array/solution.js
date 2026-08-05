/**
 * @param {number[]} nums
 * @return {number}
 */
var findShortestSubArray = function(nums) {
  const first = new Map();
  const count = new Map();
  let degree = 0;
  let answer = 0;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (!first.has(v)) first.set(v, i);
    const c = (count.get(v) || 0) + 1;
    count.set(v, c);
    const span = i - first.get(v) + 1;
    if (c > degree || (c === degree && span < answer)) {
      degree = c;
      answer = span;
    }
  }
  return answer;
};
