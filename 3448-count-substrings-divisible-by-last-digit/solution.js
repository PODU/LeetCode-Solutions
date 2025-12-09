// for each divisor d in 1..9 maintain cnt_d[r] = number of start positions l such that the substring
// r -> (10*r + x) mod d and introduces the new single-digit start (x mod d). When the current last
// digit is x (nonzero), add cnt_x[0] (substrings ending here divisible by x). O(45 * n)
/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function (s) {
  const n = s.length;
  const dig = new Int8Array(n);
  for (let i = 0; i < n; i++) dig[i] = s.charCodeAt(i) - 48;
  const cnt = [];
  for (let d = 0; d <= 9; d++) cnt.push(new Float64Array(d || 1));
  const tmp = new Float64Array(10);
  let ans = 0;
  for (let r = 0; r < n; r++) {
    const x = dig[r];
    for (let d = 1; d <= 9; d++) {
      const c = cnt[d];
      for (let j = 0; j < d; j++) tmp[j] = 0;
      for (let rem = 0; rem < d; rem++) { const v = c[rem]; if (v) tmp[(10 * rem + x) % d] += v; }
      tmp[x % d] += 1;
      for (let j = 0; j < d; j++) c[j] = tmp[j];
    }
    if (x !== 0) ans += cnt[x][0];
  }
  return ans;
};
