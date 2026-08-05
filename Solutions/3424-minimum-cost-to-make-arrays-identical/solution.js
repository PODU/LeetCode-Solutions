// (split into singletons and rearrange) then match sorted-to-sorted, paying k + sum|sortedArr-sortedBrr|
// sorted matching minimizes the sum of absolute differences. Take the cheaper. O(n log n)
/**
 * @param {number[]} arr
 * @param {number[]} brr
 * @param {number} k
 * @return {number}
 */
var minCost = function (arr, brr, k) {
  const n = arr.length;
  let noRearrange = 0;
  for (let i = 0; i < n; i++) noRearrange += Math.abs(arr[i] - brr[i]);
  const a = arr.slice().sort((x, y) => x - y);
  const b = brr.slice().sort((x, y) => x - y);
  let withRearrange = k;
  for (let i = 0; i < n; i++) withRearrange += Math.abs(a[i] - b[i]);
  return Math.min(noRearrange, withRearrange);
};
