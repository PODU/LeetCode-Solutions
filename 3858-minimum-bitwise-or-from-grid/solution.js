// decide answer bits high to low: keeping bit b zero is feasible iff every
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOR = function (grid) {
  const m = grid.length;
  const B = 17;
  let decided = 0; // bits chosen so far among high positions
  let forced = 0; // bits of the answer set to 1
  for (let b = B - 1; b >= 0; b--) {
    const lowOnes = (1 << b) - 1;
    const allowed = forced | lowOnes;
    let ok = true;
    for (let i = 0; i < m && ok; i++) {
      const row = grid[i];
      let has = false;
      for (let j = 0; j < row.length; j++) {
        if ((row[j] & ~allowed) === 0) { has = true; break; }
      }
      if (!has) ok = false;
    }
    if (!ok) forced |= 1 << b;
  }
  return forced;
};
