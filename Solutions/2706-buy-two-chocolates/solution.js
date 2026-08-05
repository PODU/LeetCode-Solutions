// buy the two cheapest; return leftover if affordable, else money. O(n)
/**
 * @param {number[]} prices
 * @param {number} money
 * @return {number}
 */
var buyChoco = function (prices, money) {
  let m1 = Infinity, m2 = Infinity;
  for (const p of prices) {
    if (p < m1) { m2 = m1; m1 = p; }
    else if (p < m2) m2 = p;
  }
  const cost = m1 + m2;
  return cost <= money ? money - cost : money;
};
