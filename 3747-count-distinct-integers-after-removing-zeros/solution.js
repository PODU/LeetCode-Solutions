// removeZeros(x) <= x and is zero-free, and every zero-free y <= n maps to
// itself, so the answer is the count of zero-free integers in [1, n]
// O(digits)
/**
 * @param {number} n
 * @return {number}
 */
var countDistinct = function (n) {
  const s = String(n);
  const d = s.length;
  let ans = 0;
  let p = 9;
  for (let k = 1; k < d; k++) { ans += p; p *= 9; }
  let pow = 1;
  for (let k = 0; k < d - 1; k++) pow *= 9; // 9^(d-1-pos) at pos 0
  let exact = true;
  for (let i = 0; i < d; i++) {
    const dig = s.charCodeAt(i) - 48;
    const less = Math.max(0, dig - 1); // choices 1..dig-1
    ans += less * pow;
    pow /= 9;
    if (dig === 0) { exact = false; break; }
  }
  if (exact) ans += 1;
  return ans;
};
