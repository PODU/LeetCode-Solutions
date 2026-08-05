// A newly-seen row contributes val * (columns not yet finalized), and vice versa
/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number}
 */
var matrixSumQueries = function (n, queries) {
  const rowSet = new Array(n).fill(false);
  const colSet = new Array(n).fill(false);
  let rowsRemaining = n, colsRemaining = n;
  let sum = 0;
  for (let i = queries.length - 1; i >= 0; i--) {
    const [type, idx, val] = queries[i];
    if (type === 0) {
      if (!rowSet[idx]) { rowSet[idx] = true; rowsRemaining--; sum += val * colsRemaining; }
    } else {
      if (!colSet[idx]) { colSet[idx] = true; colsRemaining--; sum += val * rowsRemaining; }
    }
  }
  return sum;
};
