// pick max diagonal^2 (l*l+w*w); tie -> max area. O(n)
/**
 * @param {number[][]} dimensions
 * @return {number}
 */
var areaOfMaxDiagonal = function (dimensions) {
  let bd = -1, ba = 0;
  for (const [l, w] of dimensions) {
    const dg = l * l + w * w, ar = l * w;
    if (dg > bd || (dg === bd && ar > ba)) { bd = dg; ba = ar; }
  }
  return ba;
};
