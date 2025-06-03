// classic patching: with everything in [1, reach] obtainable, a coin <= reach+1
/**
 * @param {number[]} coins
 * @param {number} target
 * @return {number}
 */
var minimumAddedCoins = function (coins, target) {
  coins.sort((a, b) => a - b);
  let reach = 0, i = 0, added = 0;
  while (reach < target) {
    if (i < coins.length && coins[i] <= reach + 1) {
      reach += coins[i++];
    } else {
      reach += reach + 1;
      added++;
    }
  }
  return added;
};
