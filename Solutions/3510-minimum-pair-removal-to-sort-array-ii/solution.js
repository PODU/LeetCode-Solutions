// doubly linked list over the values plus a min-heap of adjacent-pair sums (tie-broken by left index)
// maintain a count of "descents" (adjacent pairs with left > right); the array is sorted when it hits
// affected descent contributions, and pushes the two new adjacent-pair sums. Lazy deletion via a
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPairRemoval = function (nums) {
  const n = nums.length;
  if (n <= 1) return 0;
  const val = new Float64Array(n);
  for (let i = 0; i < n; i++) val[i] = nums[i];
  const prv = new Int32Array(n), nxt = new Int32Array(n), gen = new Int32Array(n);
  const alive = new Uint8Array(n).fill(1);
  for (let i = 0; i < n; i++) { prv[i] = i - 1; nxt[i] = i + 1 < n ? i + 1 : -1; }

  let descents = 0;
  for (let i = 0; i + 1 < n; i++) if (val[i] > val[i + 1]) descents++;

  const hs = [], hl = [], hg = [];
  const less = (i, j) => hs[i] < hs[j] || (hs[i] === hs[j] && hl[i] < hl[j]);
  const push = (s, l, g) => {
    hs.push(s); hl.push(l); hg.push(g);
    let i = hs.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (less(i, p)) { [hs[i], hs[p]] = [hs[p], hs[i]];[hl[i], hl[p]] = [hl[p], hl[i]];[hg[i], hg[p]] = [hg[p], hg[i]]; i = p; } else break; }
  };
  const pop = () => {
    const r = [hs[0], hl[0], hg[0]];
    const last = hs.length - 1;
    hs[0] = hs[last]; hl[0] = hl[last]; hg[0] = hg[last];
    hs.pop(); hl.pop(); hg.pop();
    let i = 0; const m = hs.length;
    for (;;) { let s = i, a = 2 * i + 1, b = 2 * i + 2; if (a < m && less(a, s)) s = a; if (b < m && less(b, s)) s = b; if (s === i) break;[hs[i], hs[s]] = [hs[s], hs[i]];[hl[i], hl[s]] = [hl[s], hl[i]];[hg[i], hg[s]] = [hg[s], hg[i]]; i = s; }
    return r;
  };

  for (let i = 0; i + 1 < n; i++) push(val[i] + val[i + 1], i, 0);

  let ops = 0;
  while (descents > 0) {
    const [s, li, g] = pop();
    if (!alive[li] || nxt[li] === -1 || gen[li] !== g) continue;
    const ri = nxt[li], p = prv[li], rn = nxt[ri];
    // remove old descent contributions
    if (p !== -1 && val[p] > val[li]) descents--;
    if (val[li] > val[ri]) descents--;
    if (rn !== -1 && val[ri] > val[rn]) descents--;
    // merge ri into li
    val[li] += val[ri];
    alive[ri] = 0;
    nxt[li] = rn; if (rn !== -1) prv[rn] = li;
    gen[li]++; gen[ri]++;
    // new descent contributions
    if (p !== -1 && val[p] > val[li]) descents++;
    if (rn !== -1 && val[li] > val[rn]) descents++;
    // push updated pairs
    if (p !== -1) { gen[p]++; push(val[p] + val[li], p, gen[p]); }
    if (rn !== -1) push(val[li] + val[rn], li, gen[li]);
    ops++;
  }
  return ops;
};
