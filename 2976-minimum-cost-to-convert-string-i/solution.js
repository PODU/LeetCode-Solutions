// position. O(26^3 + n)
/**
 * @param {string} source
 * @param {string} target
 * @param {character[]} original
 * @param {character[]} changed
 * @param {number[]} cost
 * @return {number}
 */
var minimumCost = function (source, target, original, changed, cost) {
  const d = Array.from({ length: 26 }, (_, i) =>
    Array.from({ length: 26 }, (_, j) => (i === j ? 0 : Infinity)));
  for (let i = 0; i < original.length; i++) {
    const a = original[i].charCodeAt(0) - 97;
    const b = changed[i].charCodeAt(0) - 97;
    if (cost[i] < d[a][b]) d[a][b] = cost[i];
  }
  for (let k = 0; k < 26; k++)
    for (let i = 0; i < 26; i++)
      for (let j = 0; j < 26; j++)
        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  let total = 0;
  for (let i = 0; i < source.length; i++) {
    const a = source.charCodeAt(i) - 97, b = target.charCodeAt(i) - 97;
    if (a === b) continue;
    if (d[a][b] === Infinity) return -1;
    total += d[a][b];
  }
  return total;
};
