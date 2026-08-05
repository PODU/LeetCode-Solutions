// nums[i] in 1..6 => val = 2^a 3^b 5^c. DP over exponent triples in a Map;
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSequences = function (nums, k) {
  const fac = v => {
    let a = 0, b = 0, c = 0;
    while (v % 2 === 0) { a++; v /= 2; }
    while (v % 3 === 0) { b++; v /= 3; }
    while (v % 5 === 0) { c++; v /= 5; }
    return v === 1 ? [a, b, c] : null;
  };
  const target = fac(k);
  if (!target) return 0;
  const key = (a, b, c) => ((a + 40) * 100 + (b + 40)) * 100 + (c + 40);
  let dp = new Map();
  dp.set(key(0, 0, 0), 1);
  for (const v of nums) {
    const [da, db, dc] = fac(v);
    const nx = new Map();
    for (const [kk, cnt] of dp) {
      const c = (kk % 100) - 40;
      const b = (Math.floor(kk / 100) % 100) - 40;
      const a = Math.floor(kk / 10000) - 40;
      const opts = da === 0 && db === 0 && dc === 0
        ? [[a, b, c, 3]] // multiply/divide/leave by 1 are identical values but distinct choices
        : [[a + da, b + db, c + dc, 1], [a - da, b - db, c - dc, 1], [a, b, c, 1]];
      for (const [na, nb, nc, mult] of opts) {
        const nk = key(na, nb, nc);
        nx.set(nk, (nx.get(nk) || 0) + cnt * mult);
      }
    }
    dp = nx;
  }
  return dp.get(key(target[0], target[1], target[2])) || 0;
};
