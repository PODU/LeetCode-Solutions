// fast modpow twice per row. O(n log c)
/**
 * @param {number[][]} variables
 * @param {number} target
 * @return {number[]}
 */
var getGoodIndices = function (variables, target) {
  const modpow = (b, e, m) => {
    let r = 1 % m;
    b %= m;
    while (e > 0) {
      if (e & 1) r = (r * b) % m;
      b = (b * b) % m;
      e >>= 1;
    }
    return r;
  };
  const res = [];
  for (let i = 0; i < variables.length; i++) {
    const [a, b, c, m] = variables[i];
    if (modpow(modpow(a, b, 10), c, m) === target) res.push(i);
  }
  return res;
};
