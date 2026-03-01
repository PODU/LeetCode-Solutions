// greedily grow the current shipment while tracking its running maximum weight. The moment a parcel is
// strictly lighter than that maximum, close a balanced shipment ending there and start fresh from the next
// parcel. Closing as early as possible leaves the most room for later shipments, so this is optimal. O(n)
/**
 * @param {number[]} weight
 * @return {number}
 */
var maxBalancedShipments = function (weight) {
  let count = 0, curMax = null;
  for (const w of weight) {
    if (curMax === null) curMax = w;
    else if (w < curMax) { count++; curMax = null; }
    else curMax = w; // w >= curMax, extend the segment
  }
  return count;
};
