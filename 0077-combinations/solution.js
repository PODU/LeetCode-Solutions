/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
var combine = function(n, k) {
  const res = [];
  const comb = [];

  const backtrack = (start) => {
    const need = k - comb.length;
    if (need === 0) {
      res.push(comb.slice());
      return;
    }
    // prune: last valid start is n - need + 1
    for (let i = start; i <= n - need + 1; i++) {
      comb.push(i);
      backtrack(i + 1);
      comb.pop();
    }
  };

  backtrack(1);
  return res;
};
