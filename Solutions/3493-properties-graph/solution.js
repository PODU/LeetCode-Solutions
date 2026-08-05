/**
 * @param {number[][]} properties
 * @param {number} k
 * @return {number}
 */
var numberOfComponents = function (properties, k) {
  const n = properties.length;
  const sets = properties.map(p => new Set(p));
  const parent = new Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    let common = 0;
    const a = sets[i], b = sets[j];
    const small = a.size <= b.size ? a : b, big = a.size <= b.size ? b : a;
    for (const v of small) if (big.has(v)) common++;
    if (common >= k) { const ra = find(i), rb = find(j); if (ra !== rb) parent[ra] = rb; }
  }
  let comps = 0;
  for (let i = 0; i < n; i++) if (find(i) === i) comps++;
  return comps;
};
