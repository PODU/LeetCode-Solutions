// 2 * sum_v a_n[v]), but n can reach 1e9 while m = r-l+1 <= 75. Encode the linear map as an m x m matrix T with
// T[i][j] = 1 iff j >= m-i (0-indexed), raise it to the (n-2) power by squaring, apply to the base vector, and sum
// O(m^3 log n) with a split multiply to keep products under 2^53
/**
 * @param {number} n
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var zigZagArrays = function (n, l, r) {
  const MOD = 1000000007;
  const m = r - l + 1;
  // take the modulus just once per output cell (products of two <MOD values otherwise exceed 2^53)
  const matmul = (X, Y) => {
    const Z = new Float64Array(m * m);
    const Xhi = new Float64Array(m * m), Xlo = new Float64Array(m * m);
    for (let t = 0; t < m * m; t++) { const x = X[t]; const h = Math.floor(x / 32768); Xhi[t] = h; Xlo[t] = x - h * 32768; }
    for (let i = 0; i < m; i++) {
      const xb = i * m;
      for (let j = 0; j < m; j++) {
        let shi = 0, slo = 0;
        for (let k = 0; k < m; k++) {
          const y = Y[k * m + j];
          shi += Xhi[xb + k] * y;
          slo += Xlo[xb + k] * y;
        }
        Z[xb + j] = ((shi % MOD) * 32768 + slo % MOD) % MOD;
      }
    }
    return Z;
  };
  let base = new Float64Array(m * m);
  for (let i = 0; i < m; i++) for (let j = Math.max(0, m - i); j < m; j++) base[i * m + j] = 1;
  let result = new Float64Array(m * m);
  for (let i = 0; i < m; i++) result[i * m + i] = 1;
  let e = n - 2;
  while (e > 0) {
    if (e % 2 === 1) result = matmul(result, base);
    e = Math.floor(e / 2);
    if (e > 0) base = matmul(base, base);
  }
  let ans = 0;
  for (let i = 0; i < m; i++) {
    let acc = 0;
    const rb = i * m;
    for (let j = 0; j < m; j++) acc += result[rb + j] * j; // result<MOD, j<m -> safe
    ans = (ans + acc) % MOD;
  }
  return (2 * ans) % MOD;
};
