// subtraction must stay >= 1, so a fix needs a strictly smaller partner
// all-even needs no odds; all-odd needs every even to exceed some odd, i.e.
/**
 * @param {number[]} nums1
 * @return {boolean}
 */
var uniformArray = function (nums1) {
  let minOdd = Infinity, minEven = Infinity;
  for (const v of nums1) {
    if (v % 2 === 1) { if (v < minOdd) minOdd = v; }
    else { if (v < minEven) minEven = v; }
  }
  if (minOdd === Infinity || minEven === Infinity) return true;
  return minOdd < minEven;
};
