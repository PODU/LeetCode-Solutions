// point at room i from start j iff D[j-1] >= req[i] + D[i] - hp with D the
// (increasing) damage prefix. Binary search the first adequate prefix per i
// O(n log n)
/**
 * @param {number} hp
 * @param {number[]} damage
 * @param {number[]} requirement
 * @return {number}
 */
var totalScore = function (hp, damage, requirement) {
  const n = damage.length;
  const D = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) D[i + 1] = D[i] + damage[i];
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    const V = requirement[i - 1] + D[i] - hp;
    // count p in [0, i-1] with D[p] >= V
    let lo = 0, hi = i; // search in D[0..i-1], hi = i means none
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (D[mid] >= V) hi = mid; else lo = mid + 1;
    }
    ans += i - lo;
  }
  return ans;
};
