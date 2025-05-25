// only the rightmost (smallest) item of each shop is available, so the buy order is
// forced to be globally ascending: sort all values, multiply by day 1..mn. O(mn log mn)
/**
 * @param {number[][]} values
 * @return {number}
 */
var maxSpending = function (values) {
  const all = values.flat().sort((a, b) => a - b);
  let total = 0;
  for (let d = 0; d < all.length; d++) total += all[d] * (d + 1);
  return total;
};
