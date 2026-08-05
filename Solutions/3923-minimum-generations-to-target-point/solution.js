// coordinates live in [0,6]^3 (343 states): simulate generations over the
// accumulated set until the target appears or the set stops growing
// O(343^2 * generations)
/**
 * @param {number[][]} points
 * @param {number[]} target
 * @return {number}
 */
var minGenerations = function (points, target) {
  const id = p => (p[0] * 7 + p[1]) * 7 + p[2];
  const tid = id(target);
  const inSet = new Uint8Array(343);
  const list = [];
  for (const p of points) {
    const i = id(p);
    if (!inSet[i]) { inSet[i] = 1; list.push(p.slice()); }
  }
  if (inSet[tid]) return 0;
  for (let gen = 1; ; gen++) {
    const added = [];
    for (let a = 0; a < list.length; a++) {
      for (let b = a + 1; b < list.length; b++) {
        const p = list[a], q = list[b];
        const c = [(p[0] + q[0]) >> 1, (p[1] + q[1]) >> 1, (p[2] + q[2]) >> 1];
        const ci = id(c);
        if (!inSet[ci]) { inSet[ci] = 1; added.push(c); }
      }
    }
    if (inSet[tid]) return gen;
    if (added.length === 0) return -1;
    for (const c of added) list.push(c);
  }
};
