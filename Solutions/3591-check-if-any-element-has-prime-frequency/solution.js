// count each value's frequency; return true if any frequency is a prime number. n <= 100 so a simple
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var checkPrimeFrequency = function (nums) {
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  const isPrime = (x) => {
    if (x < 2) return false;
    for (let i = 2; i * i <= x; i++) if (x % i === 0) return false;
    return true;
  };
  for (const f of freq.values()) if (isPrime(f)) return true;
  return false;
};
