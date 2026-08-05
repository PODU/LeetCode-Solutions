// take max per task; if fewer than k tasks naturally pick technique 1, flip
// the cheapest (t2 - t1) losses. O(n log n)
/**
 * @param {number[]} technique1
 * @param {number[]} technique2
 * @param {number} k
 * @return {number}
 */
var maxPoints = function (technique1, technique2, k) {
  const n = technique1.length;
  let total = 0, cnt1 = 0;
  const losses = [];
  for (let i = 0; i < n; i++) {
    if (technique1[i] >= technique2[i]) { total += technique1[i]; cnt1++; }
    else { total += technique2[i]; losses.push(technique2[i] - technique1[i]); }
  }
  if (cnt1 < k) {
    losses.sort((a, b) => a - b);
    for (let i = 0; i < k - cnt1; i++) total -= losses[i];
  }
  return total;
};
