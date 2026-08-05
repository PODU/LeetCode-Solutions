// A valid string is any prefix of some word, i.e. any path from the root of a trie built
// from words. Build that trie; for each start position i in target, walk the trie along
// target to find the longest match length reach[i] (target[i..i+reach-1] is a valid
// greedily count the minimum number of segments to cover the whole target (jump game II)
/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
var minValidStrings = function (words, target) {
  // trie via flat Int32Array of 26-children
  let cap = 1, nodes = 1;
  let child = new Int32Array(26).fill(-1);
  const ensure = () => { if (nodes * 26 + 26 > child.length) { const nc = new Int32Array(child.length * 2).fill(-1); nc.set(child); child = nc; } };
  for (const w of words) {
    let cur = 0;
    for (let p = 0; p < w.length; p++) {
      const c = w.charCodeAt(p) - 97;
      if (child[cur * 26 + c] === -1) { ensure(); child[cur * 26 + c] = nodes++; }
      cur = child[cur * 26 + c];
    }
  }
  const n = target.length;
  const reach = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    let cur = 0, len = 0;
    for (let j = i; j < n; j++) {
      const c = target.charCodeAt(j) - 97;
      const nx = child[cur * 26 + c];
      if (nx === -1) break;
      cur = nx; len++;
    }
    reach[i] = len; // target[i..i+len-1] matches a prefix
  }
  let ans = 0, end = 0, far = 0, i = 0;
  while (end < n) {
    while (i <= end && i < n) { if (i + reach[i] > far) far = i + reach[i]; i++; }
    if (far <= end) return -1; // stuck
    ans++; end = far;
  }
  return ans;
};
