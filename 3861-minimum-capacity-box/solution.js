// scan for the smallest adequate capacity, earliest index on ties. O(n)
/**
 * @param {number[]} capacity
 * @param {number} itemSize
 * @return {number}
 */
var minimumIndex = function (capacity, itemSize) {
  let best = -1;
  for (let i = 0; i < capacity.length; i++) {
    if (capacity[i] >= itemSize && (best === -1 || capacity[i] < capacity[best])) best = i;
  }
  return best;
};
