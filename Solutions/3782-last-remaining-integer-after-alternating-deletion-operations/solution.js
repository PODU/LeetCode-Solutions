// from the right (first survivor shifts by d iff c is even). O(log n)
/**
 * @param {number} n
 * @return {number}
 */
var lastInteger = function (n) {
  let f = 1, d = 1, c = n;
  let left = true;
  while (c > 1) {
    if (left) {
      c = Math.ceil(c / 2);
    } else {
      // keep positions with (c-1-p) even; first kept is p=0 iff c odd
      if (c % 2 === 0) f += d;
      c = Math.ceil(c / 2);
    }
    d *= 2;
    left = !left;
  }
  return f;
};
