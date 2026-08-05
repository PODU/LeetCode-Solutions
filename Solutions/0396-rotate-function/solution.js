/**
 * @param {number[]} nums
 * @return {number}
 */
// let F(k) = sum over i of i * arr_rotated_by_k[i]
var maxRotateFunction = function(nums) {
  var n = nums.length;
  var sum = 0;
  var f = 0;
  for (var i = 0; i < n; i++) {
    sum += nums[i];
    f += i * nums[i];
  }

  var max = f;
  for (var k = 1; k < n; k++) {
    f += sum - n * nums[n - k];
    if (f > max) max = f;
  }

  return max;
};
