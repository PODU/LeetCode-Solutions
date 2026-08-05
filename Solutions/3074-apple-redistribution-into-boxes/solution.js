// apples are fungible, so greedily fill the largest boxes first until their total
/**
 * @param {number[]} apple
 * @param {number[]} capacity
 * @return {number}
 */
var minimumBoxes = function (apple, capacity) {
  const total = apple.reduce((a, b) => a + b, 0);
  capacity.sort((a, b) => b - a);
  let s = 0, c = 0;
  for (const cap of capacity) { s += cap; c++; if (s >= total) break; }
  return c;
};
