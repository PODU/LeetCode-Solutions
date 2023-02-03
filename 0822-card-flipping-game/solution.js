/**
 * @param {number[]} fronts
 * @param {number[]} backs
 * @return {number}
 */
var flipgame = function(fronts, backs) {
  const forbidden = new Set();
  for (let i = 0; i < fronts.length; i++) {
    if (fronts[i] === backs[i]) forbidden.add(fronts[i]);
  }

  let best = Infinity;
  for (let i = 0; i < fronts.length; i++) {
    if (!forbidden.has(fronts[i])) best = Math.min(best, fronts[i]);
    if (!forbidden.has(backs[i])) best = Math.min(best, backs[i]);
  }

  return best === Infinity ? 0 : best;
};
