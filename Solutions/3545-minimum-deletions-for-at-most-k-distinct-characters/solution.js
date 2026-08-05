// deletions. Sort the letter frequencies descending and sum everything past the top k
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function (s, k) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  const freqs = cnt.filter((c) => c > 0).sort((a, b) => b - a);
  let del = 0;
  for (let i = k; i < freqs.length; i++) del += freqs[i];
  return del;
};
