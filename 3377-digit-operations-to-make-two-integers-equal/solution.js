// model numbers with the same digit length as graph nodes; an edge changes one digit by +-1 without
// dijkstra from n (dist[n] = n, counting the start), skipping prime nodes. Answer dist[m], or -1 if
/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var minOperations = function (n, m) {
  const s = String(n);
  const L = s.length;
  const hi = Math.pow(10, L); // exclusive upper bound for L-digit numbers
  const lo = L === 1 ? 0 : Math.pow(10, L - 1); // smallest L-digit number (no leading zero)
  // sieve primes up to hi
  const isPrime = new Uint8Array(hi).fill(1);
  isPrime[0] = 0; if (hi > 1) isPrime[1] = 0;
  for (let p = 2; p * p < hi; p++) if (isPrime[p]) for (let j = p * p; j < hi; j += p) isPrime[j] = 0;
  if (isPrime[n] || isPrime[m]) return -1;

  // min-heap on (cost, value)
  const ht = [], hv = [];
  const push = (c, v) => { ht.push(c); hv.push(v); let i = ht.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (ht[p] <= ht[i]) break; [ht[p], ht[i]] = [ht[i], ht[p]]; [hv[p], hv[i]] = [hv[i], hv[p]]; i = p; } };
  const pop = () => { const c = ht[0], v = hv[0], last = ht.length - 1; ht[0] = ht[last]; hv[0] = hv[last]; ht.pop(); hv.pop(); let i = 0; const sz = ht.length; for (;;) { let l = 2 * i + 1, r = l + 1, sm = i; if (l < sz && ht[l] < ht[sm]) sm = l; if (r < sz && ht[r] < ht[sm]) sm = r; if (sm === i) break;[ht[sm], ht[i]] = [ht[i], ht[sm]];[hv[sm], hv[i]] = [hv[i], hv[sm]]; i = sm; } return [c, v]; };

  const dist = new Float64Array(hi).fill(Infinity);
  dist[n] = n; push(n, n);
  const digs = new Array(L);
  while (ht.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    if (u === m) return d;
    // decompose u into digits
    let x = u; for (let i = L - 1; i >= 0; i--) { digs[i] = x % 10; x = (x / 10) | 0; }
    for (let i = 0; i < L; i++) {
      const orig = digs[i];
      for (const nd of [orig + 1, orig - 1]) {
        if (nd < 0 || nd > 9) continue;
        if (i === 0 && nd === 0 && L > 1) continue; // no leading zero
        const v = u + (nd - orig) * Math.pow(10, L - 1 - i);
        if (v < lo || v >= hi) continue;
        if (isPrime[v]) continue;
        const ndist = d + v;
        if (ndist < dist[v]) { dist[v] = ndist; push(ndist, v); }
      }
    }
  }
  return dist[m] === Infinity ? -1 : dist[m];
};
