/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var findChampion = function (n, edges) {
  const indeg = new Array(n).fill(0);
  for (const [, v] of edges) indeg[v]++;
  let champ = -1, count = 0;
  for (let i = 0; i < n; i++) if (indeg[i] === 0) { champ = i; count++; }
  return count === 1 ? champ : -1;
};
