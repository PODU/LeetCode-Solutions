/**
 * @param {number[]} houses
 * @param {number[]} heaters
 * @return {number}
 */
var findRadius = function(houses, heaters) {
  houses.sort((a, b) => a - b);
  heaters.sort((a, b) => a - b);
  const k = heaters.length;

  let radius = 0;

  for (const house of houses) {
    // binary search: first heater with position >= house
    let lo = 0;
    let hi = k;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (heaters[mid] < house) lo = mid + 1;
      else hi = mid;
    }

    let best = Infinity;
    if (lo < k) best = heaters[lo] - house; // heater at/after house
    if (lo > 0) best = Math.min(best, house - heaters[lo - 1]); // heater before

    if (best > radius) radius = best;
  }

  return radius;
};
