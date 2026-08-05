// concatenate, split into words where '-' joins only between letters; count
/**
 * @param {string[]} chunks
 * @param {string[]} queries
 * @return {number[]}
 */
var countWordOccurrences = function (chunks, queries) {
  const s = chunks.join('');
  const n = s.length;
  const isL = ch => ch >= 'a' && ch <= 'z';
  const count = new Map();
  let cur = '';
  const flush = () => {
    if (cur.length) {
      count.set(cur, (count.get(cur) || 0) + 1);
      cur = '';
    }
  };
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (isL(ch)) cur += ch;
    else if (ch === '-' && i > 0 && i + 1 < n && isL(s[i - 1]) && isL(s[i + 1])) cur += '-';
    else flush();
  }
  flush();
  return queries.map(q => count.get(q) || 0);
};
