// - one letter: a maximal run of a single character
// - three letters: the longest subarray with #a == #b == #c, found from the earliest boundary sharing the prefix
// pair (#a-#b, #a-#c)
// scans are O(n)
/**
 * @param {string} s
 * @return {number}
 */
var longestBalanced = function (s) {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;

  let run = 1;
  for (let i = 1; i < n; i++) { run = s[i] === s[i - 1] ? run + 1 : 1; if (run > best) best = run; }

  // two letters x,y excluding z: longest z-free subarray with #x == #y
  const pairLen = (x, y, z) => {
    let diff = 0, res = 0;
    const first = new Map();
    first.set(0, 0); // prefix diff 0 at boundary 0
    for (let i = 0; i < n; i++) {
      const ch = s[i];
      if (ch === z) { first.clear(); first.set(0, i + 1); diff = 0; continue; }
      if (ch === x) diff++; else if (ch === y) diff--;
      const b = i + 1;
      if (first.has(diff)) { const len = b - first.get(diff); if (len > res) res = len; }
      else first.set(diff, b);
    }
    return res;
  };
  best = Math.max(best, pairLen('a', 'b', 'c'), pairLen('a', 'c', 'b'), pairLen('b', 'c', 'a'));

  // three letters: longest subarray with #a == #b == #c
  let da = 0, db = 0, dc = 0; // running counts
  const seen = new Map();
  const key = (u, v) => (u + n) * (2 * n + 1) + (v + n);
  seen.set(key(0, 0), 0);
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (ch === 'a') da++; else if (ch === 'b') db++; else dc++;
    const k = key(da - db, da - dc), b = i + 1;
    if (seen.has(k)) { const len = b - seen.get(k); if (len > best) best = len; }
    else seen.set(k, b);
  }
  return best;
};
