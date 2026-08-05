/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function(matrix) {
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) return 0;

  const m = matrix.length;
  const n = matrix[0].length;
  const heights = new Int32Array(n);
  const stack = new Int32Array(n + 1);
  let best = 0;

  for (let i = 0; i < m; i++) {
    const row = matrix[i];
    for (let j = 0; j < n; j++) {
      heights[j] = row[j] === '1' ? heights[j] + 1 : 0;
    }

    // largest rectangle in histogram via monotonic increasing stack
    let top = 0; // stack size
    for (let j = 0; j <= n; j++) {
      const h = j === n ? 0 : heights[j];
      while (top > 0 && heights[stack[top - 1]] >= h) {
        const height = heights[stack[--top]];
        const left = top === 0 ? -1 : stack[top - 1];
        const width = j - left - 1;
        const area = height * width;
        if (area > best) best = area;
      }
      stack[top++] = j;
    }
  }

  return best;
};
