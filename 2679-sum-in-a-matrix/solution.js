/**
 * @param {number[][]} nums
 * @return {number}
 */
var matrixSum = function (nums) {
  for (const row of nums) row.sort((a, b) => b - a);
  const cols = nums[0].length;
  let sum = 0;
  for (let c = 0; c < cols; c++) {
    let mx = 0;
    for (const row of nums) if (row[c] > mx) mx = row[c];
    sum += mx;
  }
  return sum;
};
