// check primality of every prefix and suffix value by trial division
// O(digits * sqrt(num))
/**
 * @param {number} num
 * @return {boolean}
 */
var completePrime = function (num) {
  const isPrime = x => {
    if (x < 2) return false;
    if (x % 2 === 0) return x === 2;
    for (let d = 3; d * d <= x; d += 2) if (x % d === 0) return false;
    return true;
  };
  const s = String(num);
  for (let k = 1; k <= s.length; k++) {
    if (!isPrime(Number(s.slice(0, k)))) return false;
    if (!isPrime(Number(s.slice(s.length - k)))) return false;
  }
  return true;
};
