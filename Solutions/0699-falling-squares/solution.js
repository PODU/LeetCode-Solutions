/**
 * @param {number[][]} positions
 * @return {number[]}
 */
var fallingSquares = function(positions) {
  const placed = []; // { left, right, height }
  const answers = [];
  let best = 0;

  for (const [left, size] of positions) {
    const right = left + size;
    let base = 0;
    for (const p of placed) {
      // half-open overlap check
      if (p.left < right && left < p.right) {
        base = Math.max(base, p.height);
      }
    }
    const height = base + size;
    placed.push({ left, right, height });
    best = Math.max(best, height);
    answers.push(best);
  }

  return answers;
};
