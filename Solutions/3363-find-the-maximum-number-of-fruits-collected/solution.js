// must add 2 to i+j), so it collects exactly the diagonal. The child from (0,n-1) moves down every
// step and takes a best path strictly above the diagonal; the child from (n-1,0) mirrors it below
// DP each of those two paths. The shared corner (n-1,n-1) is counted once (in the diagonal), so
/**
 * @param {number[][]} fruits
 * @return {number}
 */
var maxCollectedFruits = function (fruits) {
  const n = fruits.length;
  const NEG = -Infinity;
  let diag = 0;
  for (let i = 0; i < n; i++) diag += fruits[i][i];

  let prev = new Array(n).fill(NEG);
  prev[n - 1] = fruits[0][n - 1];
  for (let i = 1; i < n; i++) {
    const cur = new Array(n).fill(NEG);
    const jlo = i === n - 1 ? n - 1 : i + 1;
    for (let j = jlo; j <= n - 1; j++) {
      let best = NEG;
      for (const pj of [j - 1, j, j + 1]) if (pj >= 0 && pj < n && prev[pj] > best) best = prev[pj];
      if (best > NEG) cur[j] = best + fruits[i][j];
    }
    prev = cur;
  }
  const child2 = prev[n - 1];

  // child from (n-1, 0): move right each step, stay strictly below the diagonal (i > j) until corner
  let pcol = new Array(n).fill(NEG);
  pcol[n - 1] = fruits[n - 1][0];
  for (let j = 1; j < n; j++) {
    const cur = new Array(n).fill(NEG);
    const ilo = j === n - 1 ? n - 1 : j + 1;
    for (let i = ilo; i <= n - 1; i++) {
      let best = NEG;
      for (const pi of [i - 1, i, i + 1]) if (pi >= 0 && pi < n && pcol[pi] > best) best = pcol[pi];
      if (best > NEG) cur[i] = best + fruits[i][j];
    }
    pcol = cur;
  }
  const child3 = pcol[n - 1];

  const corner = fruits[n - 1][n - 1];
  return diag + (child2 - corner) + (child3 - corner);
};
