// depth(popcount(x)) = k-1, i.e. popcount(x) is one of the small values c with depth(c) = k-1; count the
// integers in [1, n] having exactly c set bits, summed over those c. The k = 1 case must drop x = 1
// (popcount 1 but true depth 0). Counting integers <= n with exactly c bits is a standard digit walk with
// binomial coefficients. All quantities fit in a double
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var popcountDepth = function (n, k) {
  const MAXB = 60;
  const pc = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
  const depth = new Int32Array(MAXB + 1);
  depth[1] = 0;
  for (let c = 2; c <= MAXB; c++) depth[c] = 1 + depth[pc(c)];

  // pascal's triangle
  const C = Array.from({ length: MAXB + 1 }, () => new Array(MAXB + 1).fill(0));
  for (let i = 0; i <= MAXB; i++) { C[i][0] = 1; for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + (j <= i - 1 ? C[i - 1][j] : 0); }
  const comb = (a, b) => (b < 0 || b > a ? 0 : C[a][b]);

  // bits of n (LSB first)
  const bits = [];
  let t = n;
  while (t > 0) { bits.push(t % 2); t = Math.floor(t / 2); }
  const L = bits.length;
  // count integers in [1, n] with exactly c set bits
  const countBits = (c) => {
    if (c === 0) return 0; // 0 excluded from [1,n]
    let ones = 0, res = 0;
    for (let i = L - 1; i >= 0; i--) {
      if (bits[i] === 1) { res += comb(i, c - ones); ones++; }
    }
    if (ones === c) res += 1; // n itself
    return res;
  };

  if (k === 0) return 1; // only x = 1
  let ans = 0;
  for (let c = 1; c <= MAXB; c++) if (depth[c] === k - 1) ans += countBits(c);
  if (k === 1) ans -= 1; // x = 1 has popcount 1 but depth 0
  return ans;
};
