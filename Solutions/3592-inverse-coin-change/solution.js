// by scanning amounts left to right while maintaining W, the ways array for coins decided so far. At
// amount i all coins < i are fixed, so W[i] is the number of ways using them. If i is itself a coin,
// W[i] + 1 -- then apply coin i (unbounded knapsack update). If numWays[i] == W[i], i is not a coin
// any other value is impossible. Coins are discovered in increasing order. O(N^2)
/**
 * @param {number[]} numWays
 * @return {number[]}
 */
var findCoins = function (numWays) {
  const N = numWays.length;
  const W = new Array(N + 1).fill(0);
  W[0] = 1;
  const coins = [];
  for (let i = 1; i <= N; i++) {
    const target = numWays[i - 1];
    if (target === W[i]) {
    } else if (target === W[i] + 1) {
      coins.push(i);
      for (let j = i; j <= N; j++) W[j] += W[j - i];
    } else {
      return [];
    }
  }
  return coins;
};
