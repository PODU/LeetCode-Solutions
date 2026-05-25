// bucket words of length >= k by their k-prefix; count buckets with >= 2
// O(total chars)
/**
 * @param {string[]} words
 * @param {number} k
 * @return {number}
 */
var prefixConnected = function (words, k) {
  const map = new Map();
  for (const w of words) {
    if (w.length < k) continue;
    const p = w.slice(0, k);
    map.set(p, (map.get(p) || 0) + 1);
  }
  let ans = 0;
  for (const c of map.values()) if (c >= 2) ans++;
  return ans;
};
