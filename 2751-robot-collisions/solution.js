/**
 * @param {number[]} positions
 * @param {number[]} healths
 * @param {string} directions
 * @return {number[]}
 */
var survivedRobotsHealths = function (positions, healths, directions) {
  const n = positions.length;
  const idx = [...Array(n).keys()].sort((a, b) => positions[a] - positions[b]);
  const health = healths.slice();
  const stack = [];
  for (const i of idx) {
    if (directions[i] === 'R') { stack.push(i); continue; }
    let alive = true;
    while (alive && stack.length) {
      const j = stack[stack.length - 1];
      if (health[j] < health[i]) {
        health[i] -= 1;
        health[j] = 0;
        stack.pop();
      } else if (health[j] > health[i]) {
        health[j] -= 1;
        health[i] = 0;
        alive = false;
      } else {
        health[j] = 0;
        health[i] = 0;
        stack.pop();
        alive = false;
      }
    }
  }
  return health.filter((h) => h > 0);
};
