// f(N) = #perfect k-th powers in [0, N] = floor(N^(1/k)) + 1 (x >= 0);
/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
var countKthRoots = function (l, r, k) {
  const powLe = (x, N) => { // x^k <= N without overflow (N <= 1e9)
    let p = 1;
    for (let i = 0; i < k; i++) {
      p *= x;
      if (p > N) return false;
    }
    return true;
  };
  const f = N => {
    if (N < 0) return 0;
    let x = Math.floor(Math.pow(N, 1 / k)) + 2;
    while (x > 0 && !powLe(x, N)) x--;
    return x + 1; // roots 0..x
  };
  return f(r) - f(l - 1);
};
