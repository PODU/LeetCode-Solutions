/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, k) {
  let pre = 0;
  let C = 0;
  for (const v of nums) {
    pre += v;
    // need = ceil(pre/k) - 1 = floor((pre-1)/k), computed exactly
    let q = Math.floor((pre - 1) / k);
    while (q * k > pre - 1) q--;
    while ((q + 1) * k <= pre - 1) q++;
    if (q > C) C = q;
  }
  const c = BigInt(C);
  return Number(((c * (c + 1n)) / 2n) % 1000000007n);
};
