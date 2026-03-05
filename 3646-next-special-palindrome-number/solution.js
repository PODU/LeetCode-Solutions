// A special number uses each digit d exactly d times (digit 0 impossible), so it is built from a subset S
// of {1..9}; its length is sum(S). For a palindrome the number of digits with an odd count (the odd digits
// themselves) is at most one. Enumerate all such subsets (at most one odd digit). A special number is
// fixed by its left half (a permutation of the half-multiset) plus an optional center. If the length
// exceeds n's, the smallest palindrome (half sorted ascending) already beats n; if it equals n's length,
// walk half-permutations in ascending order and take the first palindrome strictly greater than n. The
/**
 * @param {number} n
 * @return {number}
 */
var specialPalindrome = function (n) {
  const digitsN = String(n);
  const len = digitsN.length;
  let best = null;

  const nextPerm = (a) => {
    let i = a.length - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) return false;
    let j = a.length - 1;
    while (a[j] <= a[i]) j--;
    [a[i], a[j]] = [a[j], a[i]];
    for (let l = i + 1, r = a.length - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]];
    return true;
  };

  const evens = [2, 4, 6, 8];
  for (let mask = 0; mask < 16; mask++) {
    const S = [];
    for (let b = 0; b < 4; b++) if (mask & (1 << b)) S.push(evens[b]);
    for (const odd of [0, 1, 3, 5, 7, 9]) {
      const set = odd ? S.concat(odd) : S.slice();
      if (set.length === 0) continue;
      let L = 0; for (const d of set) L += d;
      if (L < len) continue;
      const half = []; let center = '';
      for (const d of set) {
        if (d % 2 === 0) { for (let i = 0; i < d / 2; i++) half.push(String(d)); }
        else { for (let i = 0; i < (d - 1) / 2; i++) half.push(String(d)); center = String(d); }
      }
      half.sort();
      if (L > len) {
        const left = half.join('');
        const pal = left + center + left.split('').reverse().join('');
        const v = BigInt(pal);
        if (best === null || v < best) best = v;
      } else {
        const arr = half.slice();
        do {
          const left = arr.join('');
          const pal = left + center + left.split('').reverse().join('');
          if (pal > digitsN) { const v = BigInt(pal); if (best === null || v < best) best = v; break; }
        } while (nextPerm(arr));
      }
    }
  }
  return Number(best);
};
