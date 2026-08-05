// and its mirror n-1-p share a digit. Digit d at half-position p contributes
// d * w[p] mod k,  where w[p] = (10^p + 10^(n-1-p)) mod k, or 10^p mod k for the exact
// centre (odd n). We want the lexicographically largest (= numerically largest, fixed
// length) half whose weighted digit sum is 0 mod k. Greedy from the most significant
// (each digit 0..9) so each feasibility check is O(1). O(n * k * 10)
/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var largestPalindrome = function (n, k) {
  const h = (n + 1) >> 1; // number of free (half) positions, includes centre if odd
  // powers of 10 mod k
  const pow = new Int32Array(n);
  pow[0] = 1 % k;
  for (let i = 1; i < n; i++) pow[i] = (pow[i - 1] * 10) % k;
  const w = new Int32Array(h);
  for (let p = 0; p < h; p++) {
    const mir = n - 1 - p;
    w[p] = mir === p ? pow[p] % k : (pow[p] + pow[mir]) % k;
  }
  const reach = new Array(h + 1);
  reach[h] = new Uint8Array(k); reach[h][0] = 1;
  for (let p = h - 1; p >= 0; p--) {
    const cur = new Uint8Array(k);
    const nxt = reach[p + 1];
    for (let r = 0; r < k; r++) if (nxt[r]) {
      for (let d = 0; d <= 9; d++) cur[(d * w[p] + r) % k] = 1;
    }
    reach[p] = cur;
  }
  const half = new Uint8Array(h);
  let cur = 0;
  for (let p = 0; p < h; p++) {
    const lo = p === 0 ? 1 : 0; // no leading zero
    for (let d = 9; d >= lo; d--) {
      const nc = (cur + d * w[p]) % k;
      const need = (k - nc) % k; // residue the suffix must contribute
      if (reach[p + 1][need]) { half[p] = d; cur = nc; break; }
    }
  }
  // build the full palindrome
  const out = new Array(n);
  for (let p = 0; p < h; p++) { out[p] = half[p]; out[n - 1 - p] = half[p]; }
  return out.join('');
};
