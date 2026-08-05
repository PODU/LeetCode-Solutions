/**
 * @param {number} n
 * @param {number[]} primes
 * @return {number}
 */
var nthSuperUglyNumber = function(n, primes) {
  const k = primes.length;
  const ugly = new Array(n);
  ugly[0] = 1;

  const ptr = new Array(k).fill(0);
  const candidates = new Array(k);
  for (let i = 0; i < k; i++) candidates[i] = primes[i];

  for (let idx = 1; idx < n; idx++) {
    let next = candidates[0];
    for (let i = 1; i < k; i++) {
      if (candidates[i] < next) next = candidates[i];
    }
    ugly[idx] = next;

    for (let i = 0; i < k; i++) {
      if (candidates[i] === next) {
        ptr[i]++;
        candidates[i] = ugly[ptr[i]] * primes[i];
      }
    }
  }

  return ugly[n - 1];
};
