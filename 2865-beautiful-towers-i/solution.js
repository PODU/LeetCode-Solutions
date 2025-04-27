// peak's left side, right[i] similarly. Answer = max(left[i]+right[i]-h[i]). O(n)
/**
 * @param {number[]} heights
 * @return {number}
 */
var maximumSumOfHeights = function (heights) {
  const n = heights.length;
  const left = new Array(n).fill(0);
  const right = new Array(n).fill(0);
  let stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && heights[stack[stack.length - 1]] > heights[i]) stack.pop();
    const j = stack.length ? stack[stack.length - 1] : -1;
    left[i] = (j === -1 ? 0 : left[j]) + (i - j) * heights[i];
    stack.push(i);
  }
  stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && heights[stack[stack.length - 1]] > heights[i]) stack.pop();
    const j = stack.length ? stack[stack.length - 1] : n;
    right[i] = (j === n ? 0 : right[j]) + (j - i) * heights[i];
    stack.push(i);
  }
  let best = 0;
  for (let i = 0; i < n; i++) best = Math.max(best, left[i] + right[i] - heights[i]);
  return best;
};
