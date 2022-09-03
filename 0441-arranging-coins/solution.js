/**
 * @param {number} n
 * @return {number}
 */
// the k complete rows need k(k+1)/2 coins
var arrangeCoins = function(n) {
  return Math.floor((Math.sqrt(8 * n + 1) - 1) / 2);
};
