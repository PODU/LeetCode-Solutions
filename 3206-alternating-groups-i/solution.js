/**
 * @param {number[]} colors
 * @return {number}
 */
var numberOfAlternatingGroups = function (colors) {
  const n = colors.length;
  let c = 0;
  for (let i = 0; i < n; i++) {
    const a = colors[i], b = colors[(i + 1) % n], cc = colors[(i + 2) % n];
    if (a !== b && b !== cc) c++;
  }
  return c;
};
