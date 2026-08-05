// the min-cost perfect matching by Manhattan distance; brute-force all sink
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumMoves = function (grid) {
  const sources = [], sinks = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      if (grid[r][c] > 1) for (let x = 0; x < grid[r][c] - 1; x++) sources.push([r, c]);
      else if (grid[r][c] === 0) sinks.push([r, c]);
    }
  if (sources.length === 0) return 0;
  let best = Infinity;
  const perm = (l) => {
    if (l === sinks.length) {
      let cost = 0;
      for (let i = 0; i < sources.length; i++)
        cost += Math.abs(sources[i][0] - sinks[i][0]) + Math.abs(sources[i][1] - sinks[i][1]);
      if (cost < best) best = cost;
      return;
    }
    for (let i = l; i < sinks.length; i++) {
      [sinks[l], sinks[i]] = [sinks[i], sinks[l]];
      perm(l + 1);
      [sinks[l], sinks[i]] = [sinks[i], sinks[l]];
    }
  };
  perm(0);
  return best;
};
