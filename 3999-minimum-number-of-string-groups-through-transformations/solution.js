// A transformation rotates the even-index and odd-index subsequences
// independently, so two words are equivalent iff their E and O subsequences
// rotation of O) via the O(n) minimal-rotation two-pointer. O(total length)
/**
 * @param {string[]} words
 * @return {number}
 */
var minimumGroups = function (words) {
  const minRotation = (s) => {
    const n = s.length;
    if (n <= 1) return s;
    const t = s + s;
    let i = 0, j = 1, k = 0;
    while (i < n && j < n && k < n) {
      const a = t.charCodeAt(i + k), b = t.charCodeAt(j + k);
      if (a === b) { k++; continue; }
      if (a > b) i = i + k + 1;
      else j = j + k + 1;
      if (i === j) j++;
      k = 0;
    }
    const start = Math.min(i, j);
    return t.slice(start, start + n);
  };
  const seen = new Set();
  for (const w of words) {
    let E = '', O = '';
    for (let i = 0; i < w.length; i += 2) E += w[i];
    for (let i = 1; i < w.length; i += 2) O += w[i];
    seen.add(minRotation(E) + '|' + minRotation(O));
  }
  return seen.size;
};
