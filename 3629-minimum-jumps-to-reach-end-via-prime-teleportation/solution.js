// BFS over indices with unit-cost moves i+-1, plus prime teleportation: from index i where nums[i] is a
// whole group once (marking the prime as expanded) so the total teleport work is O(sum of prime factors)
// O((n + values) log)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minJumps = function (nums) {
  const n = nums.length;
  if (n <= 1) return 0;
  let mx = 0;
  for (const v of nums) if (v > mx) mx = v;
  // smallest prime factor sieve
  const spf = new Int32Array(mx + 1);
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) for (let j = i; j <= mx; j += i) if (spf[j] === 0) spf[j] = i;
  }
  const isPrime = (v) => v >= 2 && spf[v] === v;
  // group indices by each distinct prime factor of their value
  const group = new Map();
  for (let i = 0; i < n; i++) {
    let v = nums[i];
    while (v > 1) {
      const p = spf[v];
      let g = group.get(p);
      if (!g) { g = []; group.set(p, g); }
      g.push(i);
      while (v % p === 0) v = v / p;
    }
  }

  const dist = new Int32Array(n).fill(-1);
  const primeExpanded = new Set();
  const q = new Int32Array(n); let qh = 0, qt = 0;
  dist[0] = 0; q[qt++] = 0;
  while (qh < qt) {
    const i = q[qh++];
    const d = dist[i];
    if (i === n - 1) return d;
    if (i > 0 && dist[i - 1] === -1) { dist[i - 1] = d + 1; q[qt++] = i - 1; }
    if (i < n - 1 && dist[i + 1] === -1) { dist[i + 1] = d + 1; q[qt++] = i + 1; }
    const v = nums[i];
    if (isPrime(v) && !primeExpanded.has(v)) {
      primeExpanded.add(v);
      const g = group.get(v);
      if (g) for (const j of g) if (dist[j] === -1) { dist[j] = d + 1; q[qt++] = j; }
    }
  }
  return dist[n - 1];
};
