// characters, breaking ties toward the larger frequency. O(n)
/**
 * @param {string} s
 * @return {string}
 */
var majorityFrequencyGroup = function (s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1);
  const groups = new Map(); // k -> array of chars
  for (const [ch, k] of freq) {
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(ch);
  }
  let bestK = -1, bestSize = -1;
  for (const [k, chars] of groups) {
    if (chars.length > bestSize || (chars.length === bestSize && k > bestK)) {
      bestSize = chars.length; bestK = k;
    }
  }
  return groups.get(bestK).join('');
};
