// vowel slots with each letter repeated its count. O(n)
/**
 * @param {string} s
 * @return {string}
 */
var sortVowels = function (s) {
  const isV = ch => 'aeiou'.includes(ch);
  const freq = new Map(), firstAt = new Map();
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (!isV(ch)) continue;
    freq.set(ch, (freq.get(ch) || 0) + 1);
    if (!firstAt.has(ch)) firstAt.set(ch, i);
  }
  const order = [...freq.keys()].sort((a, b) =>
    (freq.get(b) - freq.get(a)) || (firstAt.get(a) - firstAt.get(b)));
  let fill = '';
  for (const ch of order) fill += ch.repeat(freq.get(ch));
  let j = 0, out = '';
  for (const ch of s) out += isV(ch) ? fill[j++] : ch;
  return out;
};
