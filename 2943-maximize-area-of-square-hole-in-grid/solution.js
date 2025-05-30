// (run + 1) cells; the square side is the min of the two. O(sort)
/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} hBars
 * @param {number[]} vBars
 * @return {number}
 */
var maximizeSquareHoleArea = function (n, m, hBars, vBars) {
  const longestRun = (bars) => {
    bars.sort((a, b) => a - b);
    let best = 1, cur = 1;
    for (let i = 1; i < bars.length; i++) {
      cur = bars[i] === bars[i - 1] + 1 ? cur + 1 : 1;
      if (cur > best) best = cur;
    }
    return best;
  };
  const side = Math.min(longestRun(hBars) + 1, longestRun(vBars) + 1);
  return side * side;
};
