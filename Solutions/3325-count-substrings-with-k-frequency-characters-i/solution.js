// count substrings where no character reaches k (a monotonic sliding-window property) and
// left until it drops below; then every substring ending at right within [left, right] has
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var numberOfSubstrings = function (s, k) {
  const n = s.length;
  const cnt = new Int32Array(26);
  let left = 0, good = 0;
  for (let right = 0; right < n; right++) {
    const c = s.charCodeAt(right) - 97;
    cnt[c]++;
    while (cnt[c] >= k) { cnt[s.charCodeAt(left) - 97]--; left++; }
    good += right - left + 1;
  }
  return n * (n + 1) / 2 - good;
};
