// give each node the XOR bitmask of edge chars from the root. A path u-v is
// palindromic iff mask[u]^mask[v] has <= 1 bit set. Count pairs via a frequency
// map, checking equal masks and each single-bit difference. O(n * 26)
/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
var countPalindromePaths = function (parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const mask = new Array(n).fill(0);
  const stack = [0];
  while (stack.length) {
    const u = stack.pop();
    for (const v of children[u]) {
      mask[v] = mask[u] ^ (1 << (s.charCodeAt(v) - 97));
      stack.push(v);
    }
  }
  const freq = new Map();
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const m = mask[i];
    ans += freq.get(m) || 0;
    for (let b = 0; b < 26; b++) ans += freq.get(m ^ (1 << b)) || 0;
    freq.set(m, (freq.get(m) || 0) + 1);
  }
  return ans;
};
