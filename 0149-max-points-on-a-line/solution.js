/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function(points) {
  const n = points.length;
  if (n <= 2) return n;

  const gcd = (a, b) => {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };

  let best = 1;

  for (let i = 0; i < n; i++) {
    const slopes = new Map();
    let duplicates = 0;
    let localMax = 0;

    for (let j = i + 1; j < n; j++) {
      let dx = points[j][0] - points[i][0];
      let dy = points[j][1] - points[i][1];

      if (dx === 0 && dy === 0) {
        duplicates++;
        continue;
      }

      const g = gcd(Math.abs(dx), Math.abs(dy)) || 1;
      dx /= g;
      dy /= g;

      if (dx < 0 || (dx === 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
      }

      const key = dy + '/' + dx;
      const count = (slopes.get(key) || 0) + 1;
      slopes.set(key, count);
      if (count > localMax) localMax = count;
    }

    best = Math.max(best, localMax + duplicates + 1);
  }

  return best;
};
