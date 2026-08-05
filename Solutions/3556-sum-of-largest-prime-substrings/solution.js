// s has at most 10 characters, so enumerate all substrings (leading zeros dropped via Number()), collect
/**
 * @param {string} s
 * @return {number}
 */
var sumOfLargestPrimes = function (s) {
  const isPrime = (x) => {
    if (x < 2) return false;
    if (x < 4) return true;
    if (x % 2 === 0) return false;
    for (let d = 3; d * d <= x; d += 2) if (x % d === 0) return false;
    return true;
  };
  const primes = new Set();
  const L = s.length;
  for (let i = 0; i < L; i++) {
    for (let j = i + 1; j <= L; j++) {
      const val = Number(s.slice(i, j));
      if (isPrime(val)) primes.add(val);
    }
  }
  const sorted = [...primes].sort((a, b) => b - a);
  let sum = 0;
  for (let i = 0; i < Math.min(3, sorted.length); i++) sum += sorted[i];
  return sum;
};
