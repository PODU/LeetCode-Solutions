// emit it, mark it seen, and restart from the next index. A trailing segment that never becomes unique
// before the end of s is discarded. A hash set of seen segments gives O(1) membership. O(n * avg segment
// length) overall
/**
 * @param {string} s
 * @return {string[]}
 */
var partitionString = function (s) {
  const seen = new Set();
  const res = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    cur += s[i];
    if (!seen.has(cur)) {
      seen.add(cur);
      res.push(cur);
      cur = '';
    }
  }
  return res;
};
