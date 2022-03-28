/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function(s, p) {
  let i = 0; // pointer into s
  let j = 0; // pointer into p
  let starIdx = -1; // position of the last '*' in p
  let sTmp = 0; // s index captured when that '*' was seen

  while (i < s.length) {
    if (j < p.length && (p[j] === '?' || p[j] === s[i])) {
      i++;
      j++;
    } else if (j < p.length && p[j] === '*') {
      starIdx = j;
      sTmp = i;
      j++;
    } else if (starIdx !== -1) {
      // mismatch: let the last '*' absorb one more char of s
      j = starIdx + 1;
      sTmp++;
      i = sTmp;
    } else {
      return false;
    }
  }

  // remaining pattern must be all stars to match the empty tail of s
  while (j < p.length && p[j] === '*') j++;

  return j === p.length;
};
