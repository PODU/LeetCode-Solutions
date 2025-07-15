// pick the k largest; the i-th pick (0-indexed) is decremented by i (floored at
// 0). Sort descending and sum max(happiness[i]-i, 0). O(n log n)
/**
 * @param {number[]} happiness
 * @param {number} k
 * @return {number}
 */
var maximumHappinessSum = function (happiness, k) {
  happiness.sort((a, b) => b - a);
  let sum = 0;
  for (let i = 0; i < k; i++) {
    const v = happiness[i] - i;
    if (v > 0) sum += v; else break;
  }
  return sum;
};
