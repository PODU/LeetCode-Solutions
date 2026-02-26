// enumerate the AND-group B over all subsets (n <= 19). The remaining elements R are split into A and C;
// since XOR(A) XOR XOR(C) = XOR(R) = X, writing a = XOR(A) gives XOR(A)+XOR(C) = a + (a^X) = X + 2*(a & ~X)
// (from a+b = (a^b) + 2*(a&b)). Maximizing a & ~X over the achievable XOR values a (the linear span of R)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeXorAndXor = function (nums) {
  const n = nums.length;
  const full = 1 << n;
  let total = 0;
  for (const v of nums) total ^= v;
  const xorB = new Int32Array(full), andB = new Int32Array(full);
  for (let S = 1; S < full; S++) {
    const low = S & -S;
    const i = 31 - Math.clz32(low);
    const rest = S ^ low;
    xorB[S] = xorB[rest] ^ nums[i];
    andB[S] = rest === 0 ? nums[i] : (andB[rest] & nums[i]);
  }
  const MASK = (1 << 30) - 1;
  const basis = new Int32Array(30);
  let ans = 0;
  for (let S = 0; S < full; S++) {
    const X = total ^ xorB[S];
    const M = (~X) & MASK;
    basis.fill(0);
    let comp = (full - 1) ^ S;
    while (comp) {
      const lb = comp & -comp; comp ^= lb;
      const i = 31 - Math.clz32(lb);
      let v = nums[i] & M;
      for (let b = 29; b >= 0 && v; b--) {
        if (!((v >> b) & 1)) continue;
        if (!basis[b]) { basis[b] = v; break; }
        v ^= basis[b];
      }
    }
    let maxx = 0;
    for (let b = 29; b >= 0; b--) if (basis[b] && (maxx ^ basis[b]) > maxx) maxx ^= basis[b];
    const andVal = S === 0 ? 0 : andB[S];
    const cand = andVal + X + 2 * maxx;
    if (cand > ans) ans = cand;
  }
  return ans;
};
