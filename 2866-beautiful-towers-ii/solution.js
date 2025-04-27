// same as I but O(n) is required: monotonic-stack prefix (non-decreasing left) and
// suffix (non-increasing right) sums, combine over each peak. O(n)
/**
 * @param {number[]} maxHeights
 * @return {number}
 */
var maximumSumOfHeights = function (maxHeights) {
  const n = maxHeights.length;
  const left = new Array(n).fill(0);
  const right = new Array(n).fill(0);
  let stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && maxHeights[stack[stack.length - 1]] > maxHeights[i]) stack.pop();
    const j = stack.length ? stack[stack.length - 1] : -1;
    left[i] = (j === -1 ? 0 : left[j]) + (i - j) * maxHeights[i];
    stack.push(i);
  }
  stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && maxHeights[stack[stack.length - 1]] > maxHeights[i]) stack.pop();
    const j = stack.length ? stack[stack.length - 1] : n;
    right[i] = (j === n ? 0 : right[j]) + (j - i) * maxHeights[i];
    stack.push(i);
  }
  let best = 0;
  for (let i = 0; i < n; i++) best = Math.max(best, left[i] + right[i] - maxHeights[i]);
  return best;
};
