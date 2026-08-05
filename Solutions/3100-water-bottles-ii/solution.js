// drink all full bottles; each exchange trades numExchange empties for one full
// (drink it, keep the empty), and numExchange grows by 1 after each exchange
/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
var maxBottlesDrunk = function (numBottles, numExchange) {
  let drunk = numBottles, empty = numBottles;
  while (empty >= numExchange) {
    empty -= numExchange;
    numExchange++;
    drunk++;
    empty++;
  }
  return drunk;
};
