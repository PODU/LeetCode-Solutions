/**
 * @param {number[][]} nums
 * @return {number}
 */
var numberOfPoints = function (nums) {
  const covered = new Set();
  for (const [s, e] of nums) for (let x = s; x <= e; x++) covered.add(x);
  return covered.size;
};
