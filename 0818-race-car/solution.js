/**
 * @param {number} target
 * @return {number}
 */
var racecar = function(target) {
  const limit = target * 2;
  const key = (p, s) => p + ',' + s;

  const visited = new Set();
  visited.add(key(0, 1));
  let queue = [[0, 1]];
  let steps = 0;

  while (queue.length) {
    const next = [];
    for (const [pos, speed] of queue) {
      if (pos === target) return steps;

      const aPos = pos + speed;
      const aSpeed = speed * 2;
      if (aPos >= 0 && aPos <= limit) {
        const k = key(aPos, aSpeed);
        if (!visited.has(k)) {
          visited.add(k);
          next.push([aPos, aSpeed]);
        }
      }

      const rSpeed = speed > 0 ? -1 : 1;
      const k = key(pos, rSpeed);
      if (!visited.has(k)) {
        visited.add(k);
        next.push([pos, rSpeed]);
      }
    }
    queue = next;
    steps++;
  }

  return -1;
};
