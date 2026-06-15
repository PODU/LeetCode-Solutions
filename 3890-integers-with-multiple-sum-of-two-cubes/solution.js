// enumerate a <= b with a^3 + b^3 <= n (b <= 1000); collect sums seen at
// least twice. O(cbrt(n)^2)
/**
 * @param {number} n
 * @return {number[]}
 */
var findGoodIntegers = function (n) {
  const cnt = new Map();
  for (let a = 1; ; a++) {
    const a3 = a * a * a;
    if (a3 * 2 > n) break;
    for (let b = a; ; b++) {
      const s = a3 + b * b * b;
      if (s > n) break;
      cnt.set(s, (cnt.get(s) || 0) + 1);
    }
  }
  const out = [];
  for (const [s, c] of cnt) if (c >= 2) out.push(s);
  out.sort((a, b) => a - b);
  return out;
};
