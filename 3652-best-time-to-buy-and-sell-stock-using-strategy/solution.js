// change is (sum of prices over the last half) - (original strategy*price over the whole window). Use
// prefix sums of prices and of strategy*price to evaluate every window in O(1); add the best non-negative
/**
 * @param {number[]} prices
 * @param {number[]} strategy
 * @param {number} k
 * @return {number}
 */
var maxProfit = function (prices, strategy, k) {
  const n = prices.length;
  const pP = new Float64Array(n + 1), pSP = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    pP[i + 1] = pP[i] + prices[i];
    pSP[i + 1] = pSP[i] + strategy[i] * prices[i];
  }
  const base = pSP[n];
  const half = k / 2;
  let bestDelta = 0;
  for (let s = 0; s + k <= n; s++) {
    const newContrib = pP[s + k] - pP[s + half]; // last half sold
    const origContrib = pSP[s + k] - pSP[s];
    const delta = newContrib - origContrib;
    if (delta > bestDelta) bestDelta = delta;
  }
  return base + bestDelta;
};
