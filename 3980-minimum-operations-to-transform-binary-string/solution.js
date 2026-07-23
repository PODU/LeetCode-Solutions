// counting argument: with C total pair-clears and set ops determined by
// index with s1='1', s2='0' using edges (i,i+1): greedy left-to-right, the
/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var minOperations = function (s1, s2) {
  const n = s1.length;
  let ones1 = 0, ones2 = 0;
  for (let i = 0; i < n; i++) {
    if (s1[i] === '1') ones1++;
    if (s2[i] === '1') ones2++;
  }
  let C = 0;
  let coveredNext = false; // current index already covered by edge (i-1, i)
  for (let i = 0; i < n; i++) {
    const need = s1[i] === '1' && s2[i] === '0';
    if (!need) { coveredNext = false; continue; }
    if (coveredNext) { coveredNext = false; continue; }
    if (n === 1) return -1;
    C++;
    if (i < n - 1) coveredNext = true; // edge (i, i+1)
    else coveredNext = false; // edge (n-2, n-1), already past n-2
  }
  return 3 * C + ones2 - ones1;
};
