// greedy MSB-first: at each position spend a t-bit opposite to s[i] if any
// remain. O(n)
/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var maximumXor = function (s, t) {
  const n = s.length;
  const cnt = [0, 0];
  for (let i = 0; i < n; i++) cnt[t.charCodeAt(i) - 48]++;
  let out = '';
  for (let i = 0; i < n; i++) {
    const want = s[i] === '0' ? 1 : 0;
    if (cnt[want] > 0) { cnt[want]--; out += '1'; }
    else { cnt[1 - want]--; out += '0'; }
  }
  return out;
};
