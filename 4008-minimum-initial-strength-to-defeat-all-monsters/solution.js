// bonus per index via diff array. Feasibility of an initial strength S is
// monotone (larger S keeps the whole trajectory pointwise higher), so binary
// search S in [0, sum(monsters)] with an O(n) simulation. O(n log sum)
/**
 * @param {number[]} monsters
 * @param {number[][]} boosts
 * @return {number}
 */
var minInitialStrength = function (monsters, boosts) {
  const n = monsters.length;
  const diff = new Float64Array(n + 1);
  for (const [l, r, v] of boosts) {
    diff[l] += v;
    diff[r + 1] -= v;
  }
  const bonus = new Float64Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) {
    acc += diff[i];
    bonus[i] = acc;
  }
  const ok = (S) => {
    let cur = S;
    for (let i = 0; i < n; i++) {
      if (cur + bonus[i] < monsters[i]) return false;
      cur -= monsters[i];
      if (cur < 0) cur = 0;
    }
    return true;
  };
  let lo = 0, hi = 0;
  for (const v of monsters) hi += v;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};
