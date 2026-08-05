// lenA + lenB + |medA - medB|. O(3^12 + 2^12 * 12 * 31 * log 500)
/**
 * @param {number[][]} lists
 * @return {number}
 */
var minMergeCost = function (lists) {
  const L = lists.length;
  const full = (1 << L) - 1;
  const lens = new Int32Array(1 << L);
  for (let mask = 1; mask <= full; mask++) {
    const low = mask & -mask;
    const i = Math.log2(low) | 0;
    lens[mask] = lens[mask ^ low] + lists[i].length;
  }
  // count elements <= v in list i
  const cntLE = (arr, v) => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] <= v) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  const med = new Float64Array(1 << L);
  for (let mask = 1; mask <= full; mask++) {
    const need = (lens[mask] + 1) >> 1; // left-middle rank
    let lo = -1000000000, hi = 1000000000;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      let c = 0;
      for (let i = 0; i < L; i++) if (mask & (1 << i)) c += cntLE(lists[i], mid);
      if (c >= need) hi = mid; else lo = mid + 1;
    }
    med[mask] = lo;
  }
  const dp = new Float64Array(1 << L).fill(Infinity);
  for (let i = 0; i < L; i++) dp[1 << i] = 0;
  for (let mask = 1; mask <= full; mask++) {
    if (dp[mask] < Infinity && (mask & (mask - 1)) === 0) continue;
    for (let sub = (mask - 1) & mask; sub > 0; sub = (sub - 1) & mask) {
      const other = mask ^ sub;
      if (sub < other) continue; // each split once
      if (dp[sub] === Infinity || dp[other] === Infinity) continue;
      const c = dp[sub] + dp[other] + lens[sub] + lens[other] + Math.abs(med[sub] - med[other]);
      if (c < dp[mask]) dp[mask] = c;
    }
  }
  return dp[full];
};
