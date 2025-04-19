// divisible by 25 means ending in 00/25/50/75 (or reducing to "0"). For each
/**
 * @param {string} num
 * @return {number}
 */
var minimumOperations = function (num) {
  const n = num.length;
  let ans = num.includes('0') ? n - 1 : n; // reduce to "0"
  for (const t of ['00', '25', '50', '75']) {
    let j = -1;
    for (let x = n - 1; x >= 0; x--) if (num[x] === t[1]) { j = x; break; }
    if (j === -1) continue;
    let i = -1;
    for (let x = j - 1; x >= 0; x--) if (num[x] === t[0]) { i = x; break; }
    if (i === -1) continue;
    ans = Math.min(ans, (n - 1 - j) + (j - i - 1));
  }
  return ans;
};
