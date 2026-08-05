/**
 * @param {number[]} widths
 * @param {string} s
 * @return {number[]}
 */
// greedily fill lines with a maximum width of 100 pixels
var numberOfLines = function(widths, s) {
  const A = "a".charCodeAt(0);
  let lines = 1;
  let width = 0;
  for (let i = 0; i < s.length; i++) {
    const w = widths[s.charCodeAt(i) - A];
    if (width + w > 100) {
      lines++;
      width = w;
    } else {
      width += w;
    }
  }
  return [lines, width];
};
