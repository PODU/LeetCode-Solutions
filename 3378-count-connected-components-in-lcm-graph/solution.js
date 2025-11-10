// two nodes connect iff lcm(a,b) <= threshold. Any value > threshold has no edges (lcm >= max), so
// each such node is its own component (even duplicates, since lcm(v,v)=v>threshold). For values
// <= threshold, a and b are connected iff their lcm L <= threshold; L is then a common multiple of
// with a stored representative divisor of t. Components = DSU roots among distinct values plus the
/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var countComponents = function (nums, threshold) {
  // distinct values <= threshold (map value -> id); count nodes > threshold
  const valId = new Map();
  let ids = 0, bigNodes = 0;
  for (const v of nums) {
    if (v > threshold) { bigNodes++; continue; }
    if (!valId.has(v)) valId.set(v, ids++);
  }
  const parent = new Int32Array(ids);
  for (let i = 0; i < ids; i++) parent[i] = i;
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  let comp = ids;
  const union = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) { parent[ra] = rb; comp--; } };

  const rep = new Int32Array(threshold + 1).fill(-1); // rep[t] = a distinct value dividing t
  for (const [v, id] of valId) {
    for (let t = v; t <= threshold; t += v) {
      if (rep[t] === -1) rep[t] = id;
      else union(id, rep[t]);
    }
  }
  return comp + bigNodes;
};
