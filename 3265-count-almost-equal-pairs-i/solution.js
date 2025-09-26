// x and y are almost equal if one swap on either makes them equal. Pad both to the same
// length L = max(len). If the padded strings are already equal (0 swaps) or differ in
// equal digit multisets -- is the only way exactly two positions can differ), they are
// almost equal. n <= 100 so O(n^2 * L)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countPairs = function (nums) {
  const s = nums.map(String);
  const n = s.length;
  const almost = (x, y) => {
    const L = Math.max(x.length, y.length);
    x = x.padStart(L, '0'); y = y.padStart(L, '0');
    const diff = [];
    for (let i = 0; i < L; i++) if (x[i] !== y[i]) { diff.push(i); if (diff.length > 2) return false; }
    if (diff.length === 0) return true;
    if (diff.length === 2) {
      const [i, j] = diff;
      return x[i] === y[j] && x[j] === y[i];
    }
    return false;
  };
  let ans = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (almost(s[i], s[j])) ans++;
  return ans;
};
