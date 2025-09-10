// each operation deletes two equal characters (removing one on each side of a
// to 1 if k is odd, else 2. Sum over letters. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var minimumLength = function (s) {
  const cnt = new Array(26).fill(0);
  for (const c of s) cnt[c.charCodeAt(0) - 97]++;
  let total = 0;
  for (const k of cnt) if (k > 0) total += (k % 2 === 0 ? 2 : 1);
  return total;
};
