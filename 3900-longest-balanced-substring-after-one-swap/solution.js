// A useful swap moves one 1 out / one 0 in (or vice versa), so answer = max
// over prefix-diff windows with sum 0, or sum +-2 where the needed opposite
// lists per prefix value and binary search the first feasible l. O(n log n)
/**
 * @param {string} s
 * @return {number}
 */
var longestBalanced = function (s) {
  const n = s.length;
  const onesPref = new Int32Array(n + 1), zerosPref = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    onesPref[i + 1] = onesPref[i] + (s[i] === '1' ? 1 : 0);
    zerosPref[i + 1] = zerosPref[i] + (s[i] === '0' ? 1 : 0);
  }
  const totalOnes = onesPref[n], totalZeros = zerosPref[n];
  const occ = new Map(); // prefix diff -> sorted list of prefix indices
  const add = (P, i) => {
    if (!occ.has(P)) occ.set(P, []);
    occ.get(P).push(i);
  };
  add(0, 0);
  let ans = 0, P = 0;
  // first l in list with pred(l) true (pred monotone: false...false true...true)
  const firstOk = (list, pred) => {
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pred(list[mid])) hi = mid; else lo = mid + 1;
    }
    return lo < list.length ? list[lo] : -1;
  };
  for (let r = 1; r <= n; r++) {
    P += s[r - 1] === '1' ? 1 : -1;
    const zeroList = occ.get(P);
    if (zeroList) {
      const l = zeroList[0];
      if (r - l > ans) ans = r - l;
    }
    const plus2 = occ.get(P - 2); // window sum +2: need a 0 outside
    if (plus2) {
      const bound = zerosPref[r] - totalZeros + 1; // zerosPref[l] >= bound
      const l = firstOk(plus2, li => zerosPref[li] >= bound);
      if (l !== -1 && r - l > ans) ans = r - l;
    }
    const minus2 = occ.get(P + 2); // window sum -2: need a 1 outside
    if (minus2) {
      const bound = onesPref[r] - totalOnes + 1; // onesPref[l] >= bound
      const l = firstOk(minus2, li => onesPref[li] >= bound);
      if (l !== -1 && r - l > ans) ans = r - l;
    }
    add(P, r);
  }
  return ans;
};
