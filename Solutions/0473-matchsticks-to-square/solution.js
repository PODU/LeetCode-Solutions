/**
 * @param {number[]} matchsticks
 * @return {boolean}
 */
var makesquare = function(matchsticks) {
  const n = matchsticks.length;
  if (n < 4) return false;

  let total = 0;
  for (const m of matchsticks) total += m;
  if (total % 4 !== 0) return false;

  const side = total / 4;
  matchsticks.sort((a, b) => b - a);
  if (matchsticks[0] > side) return false;

  const sides = [0, 0, 0, 0];

  const backtrack = (idx) => {
    if (idx === n) return true; // all placed; sums guaranteed equal
    const stick = matchsticks[idx];
    for (let s = 0; s < 4; s++) {
      if (sides[s] + stick > side) continue;
      let dup = false;
      for (let k = 0; k < s; k++) {
        if (sides[k] === sides[s]) { dup = true; break; }
      }
      if (dup) continue;

      sides[s] += stick;
      if (backtrack(idx + 1)) return true;
      sides[s] -= stick;
    }
    return false;
  };

  return backtrack(0);
};
