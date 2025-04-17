// character multisets on even and on odd positions must each match. O(n)
/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkStrings = function (s1, s2) {
  const e1 = new Array(26).fill(0), o1 = new Array(26).fill(0);
  const e2 = new Array(26).fill(0), o2 = new Array(26).fill(0);
  for (let i = 0; i < s1.length; i++) {
    const a = s1.charCodeAt(i) - 97, b = s2.charCodeAt(i) - 97;
    if (i % 2 === 0) { e1[a]++; e2[b]++; } else { o1[a]++; o2[b]++; }
  }
  for (let i = 0; i < 26; i++) if (e1[i] !== e2[i] || o1[i] !== o2[i]) return false;
  return true;
};
