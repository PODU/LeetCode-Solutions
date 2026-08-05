// a length) and return the first one that is not a substring of any other array
// string; "" if none. n,|s| small. O(n^2 * L^3)
/**
 * @param {string[]} arr
 * @return {string[]}
 */
var shortestSubstrings = function (arr) {
  const n = arr.length, res = [];
  for (let i = 0; i < n; i++) {
    const s = arr[i];
    let best = "";
    outer:
    for (let L = 1; L <= s.length; L++) {
      const subs = new Set();
      for (let j = 0; j + L <= s.length; j++) subs.add(s.slice(j, j + L));
      const sorted = [...subs].sort();
      for (const sub of sorted) {
        let ok = true;
        for (let t = 0; t < n; t++) if (t !== i && arr[t].includes(sub)) { ok = false; break; }
        if (ok) { best = sub; break outer; }
      }
    }
    res.push(best);
  }
  return res;
};
