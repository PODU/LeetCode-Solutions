/**
 * @param {string} n
 * @return {string}
 */
var nearestPalindromic = function (n) {
  const len = n.length;
  const original = BigInt(n);

  const candidates = new Set();

  // length-boundary palindromes
  candidates.add(10n ** BigInt(len - 1) - 1n); // e.g. 999
  candidates.add(10n ** BigInt(len) + 1n); // e.g. 1001

  // mirror the first half for firstHalf, firstHalf-1, firstHalf+1
  const halfLen = Math.floor((len + 1) / 2);
  const firstHalf = BigInt(n.slice(0, halfLen));

  for (const h of [firstHalf - 1n, firstHalf, firstHalf + 1n]) {
    const prefix = h.toString();
    const tail = prefix.split('').reverse().join('');
    const palindrome =
      len % 2 === 0 ? prefix + tail : prefix + tail.slice(1);
    candidates.add(BigInt(palindrome));
  }

  let best = null;
  for (const cand of candidates) {
    if (cand === original || cand < 0n) continue;
    if (best === null) {
      best = cand;
      continue;
    }
    const diff = cand > original ? cand - original : original - cand;
    const bestDiff = best > original ? best - original : original - best;
    if (diff < bestDiff || (diff === bestDiff && cand < best)) {
      best = cand;
    }
  }

  return best.toString();
};
