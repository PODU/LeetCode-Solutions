/**
 * @param {number} n
 * @return {number}
 */
// we want the largest palindrome expressible as a product of two n-digit numbers
var largestPalindrome = function(n) {
  if (n === 1) return 9;

  const upperNum = Math.pow(10, n) - 1;
  const lowerNum = Math.pow(10, n - 1);
  const upper = BigInt(upperNum);
  const lower = BigInt(lowerNum);

  for (let left = upperNum; left >= lowerNum; left--) {
    // build palindrome by mirroring the left half
    let p = BigInt(left);
    let mirror = left;
    while (mirror > 0) {
      p = p * 10n + BigInt(mirror % 10);
      mirror = Math.floor(mirror / 10);
    }

    for (let d = upper; d * d >= p; d--) {
      if (p % d === 0n) {
        const cofactor = p / d;
        if (cofactor >= lower && cofactor <= upper) {
          return Number(p % 1337n);
        }
      }
    }
  }

  return -1;
};
