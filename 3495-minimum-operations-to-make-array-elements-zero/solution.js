// steps(x) = times to divide x by 4 until 0; it equals d on [4^(d-1), 4^d - 1]. Each operation divides
// TWO elements once, so total divisions T = sum of steps over [l,r] needs >= ceil(T/2) operations, and
// the largest element (r) alone needs steps(r) operations. Answer per query = max(ceil(T/2),
// steps(r)). Sum S(N)=sum_{x<=N} steps(x) computed over the constant-step blocks. O(queries * log r)
/**
 * @param {number[][]} queries
 * @return {number}
 */
var minOperations = function (queries) {
  const steps = (x) => { let d = 0; while (x > 0) { x = Math.floor(x / 4); d++; } return d; };
  const S = (N) => { // sum of steps over 1..N
    let sum = 0, low = 1, d = 1;
    while (low <= N) {
      const high = low * 4 - 1;
      const cnt = Math.min(N, high) - low + 1;
      sum += cnt * d;
      low *= 4; d++;
    }
    return sum;
  };
  let ans = 0;
  for (const [l, r] of queries) {
    const T = S(r) - S(l - 1);
    ans += Math.max(Math.ceil(T / 2), steps(r));
  }
  return ans;
};
