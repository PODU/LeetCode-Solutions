/**
 * @param {number} k
 * @param {number} n
 * @return {number[][]}
 */
// find all combinations of k distinct numbers from 1..9 that sum to n
var combinationSum3 = function(k, n) {
  const res = [];
  const path = [];

  const backtrack = (start, remainCount, remainSum) => {
    if (remainCount === 0) {
      if (remainSum === 0) res.push(path.slice());
      return;
    }
    // prune: not enough numbers left in [start..9] to fill remainCount slots
    if (9 - start + 1 < remainCount) return;

    for (let num = start; num <= 9; num++) {
      if (num > remainSum) break; // numbers only grow; no point continuing
      path.push(num);
      backtrack(num + 1, remainCount - 1, remainSum - num);
      path.pop();
    }
  };

  backtrack(1, k, n);
  return res;
};
