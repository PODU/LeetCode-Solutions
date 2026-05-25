// rob[i] = nums[i] + max(skip[i-1], colors differ ? rob[i-1] : -inf);
/**
 * @param {number[]} nums
 * @param {number[]} colors
 * @return {number}
 */
var rob = function (nums, colors) {
  const n = nums.length;
  let robP = nums[0], skipP = 0;
  for (let i = 1; i < n; i++) {
    let best = skipP;
    if (colors[i] !== colors[i - 1] && robP > best) best = robP;
    const robC = nums[i] + best;
    const skipC = Math.max(robP, skipP);
    robP = robC;
    skipP = skipC;
  }
  return Math.max(robP, skipP);
};
