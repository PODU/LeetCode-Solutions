/**
 * @param {number} n
 * @return {number[][]}
 */
var findPrimePairs = function (n) {
  if (n < 4) return [];
  const isComp = new Uint8Array(n + 1);
  for (let i = 2; i * i <= n; i++) if (!isComp[i]) for (let j = i * i; j <= n; j += i) isComp[j] = 1;
  const res = [];
  for (let x = 2; x <= n - x; x++) if (!isComp[x] && !isComp[n - x]) res.push([x, n - x]);
  return res;
};
