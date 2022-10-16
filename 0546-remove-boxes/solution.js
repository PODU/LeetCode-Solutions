/**
 * @param {number[]} boxes
 * @return {number}
 */
var removeBoxes = function(boxes) {
  const n = boxes.length;
  if (n === 0) return 0;
  const memo = new Map();

  const dp = (i, j, k) => {
    if (i > j) return 0;

    // merge leading equal-colored boxes into k
    while (i < j && boxes[i + 1] === boxes[i]) {
      i++;
      k++;
    }

    const key = i * n * n + j * n + k;
    if (memo.has(key)) return memo.get(key);

    // option 1: remove the current run of (k + 1) same-colored boxes now
    let best = (k + 1) * (k + 1) + dp(i + 1, j, 0);

    // option 2: defer, matching a later box of the same color
    for (let m = i + 1; m <= j; m++) {
      if (boxes[m] === boxes[i]) {
        best = Math.max(best, dp(i + 1, m - 1, 0) + dp(m, j, k + 1));
      }
    }

    memo.set(key, best);
    return best;
  };

  return dp(0, n - 1, 0);
};
