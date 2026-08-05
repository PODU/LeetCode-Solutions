// take the two largest digits (a digit may repeat) and multiply them
/**
 * @param {number} n
 * @return {number}
 */
var maxProduct = function (n) {
  let a = 0, b = 0; // two largest digits
  for (const ch of String(n)) {
    const d = +ch;
    if (d >= a) { b = a; a = d; }
    else if (d > b) b = d;
  }
  return a * b;
};
