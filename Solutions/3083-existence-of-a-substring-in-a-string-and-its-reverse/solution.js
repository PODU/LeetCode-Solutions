// true iff some length-2 substring's reverse also appears in s. Collect all
// 2-grams, check any has its reverse present. O(n)
/**
 * @param {string} s
 * @return {boolean}
 */
var isSubstringPresent = function (s) {
  const set = new Set();
  for (let i = 0; i + 1 < s.length; i++) set.add(s[i] + s[i + 1]);
  for (const g of set) if (set.has(g[1] + g[0])) return true;
  return false;
};
