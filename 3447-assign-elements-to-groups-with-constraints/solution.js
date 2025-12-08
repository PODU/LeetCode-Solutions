// for each group value g we want the smallest-index element whose value divides g. Dedupe elements to
// then group i answers best[groups[i]]. O(maxG * H(distinct) + n)
/**
 * @param {number[]} groups
 * @param {number[]} elements
 * @return {number[]}
 */
var assignElements = function (groups, elements) {
  let maxG = 0;
  for (const g of groups) if (g > maxG) maxG = g;
  const best = new Int32Array(maxG + 1).fill(-1);
  const minIdx = new Map();
  for (let j = 0; j < elements.length; j++) if (!minIdx.has(elements[j])) minIdx.set(elements[j], j);
  const entries = [...minIdx.entries()].sort((a, b) => a[1] - b[1]);
  for (const [v, j] of entries) {
    if (v > maxG) continue;
    for (let m = v; m <= maxG; m += v) if (best[m] === -1) best[m] = j;
  }
  return groups.map(g => best[g]);
};
