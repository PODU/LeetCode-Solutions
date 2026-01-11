// each group replaced by its maximum, and the group-maxima must be non-decreasing left to right. We
// want the most groups. Process right to left with a stack of group maxima (the right neighbour on top)
// for each new element, if it exceeds the top max the sequence [cur, top] would be decreasing, so we
// stack size is the maximum number of groups. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumPossibleSize = function (nums) {
  const st = [];
  let sp = 0;
  for (let i = nums.length - 1; i >= 0; i--) {
    let cur = nums[i];
    while (sp > 0 && cur > st[sp - 1]) sp--;
    st[sp++] = cur;
  }
  return sp;
};
