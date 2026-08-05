// sort caps descending; greedily give each tower the largest height not exceeding its cap
// to 0 or below, assignment is impossible. Sum the assigned heights
/**
 * @param {number[]} maximumHeight
 * @return {number}
 */
var maximumTotalSum = function (maximumHeight) {
  maximumHeight.sort((a, b) => b - a);
  let prev = Infinity, sum = 0;
  for (const cap of maximumHeight) {
    const cur = Math.min(cap, prev - 1);
    if (cur <= 0) return -1;
    sum += cur;
    prev = cur;
  }
  return sum;
};
