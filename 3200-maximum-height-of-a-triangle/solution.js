// rows must alternate colors and row i needs i balls. Try both starting colors
/**
 * @param {number} red
 * @param {number} blue
 * @return {number}
 */
var maxHeightOfTriangle = function (red, blue) {
  const calc = (a, b) => {
    let h = 0;
    for (; ;) {
      const need = h + 1;
      if (h % 2 === 0) { if (a >= need) a -= need; else break; }
      else { if (b >= need) b -= need; else break; }
      h++;
    }
    return h;
  };
  return Math.max(calc(red, blue), calc(blue, red));
};
