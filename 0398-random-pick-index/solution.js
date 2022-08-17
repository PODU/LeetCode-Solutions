/**
 * @param {number[]} nums
 */
var Solution = function(nums) {
  this.nums = nums;
};

/**
 * @param {number} target
 * @return {number}
 */
Solution.prototype.pick = function(target) {
  var result = -1;
  var count = 0;
  for (var i = 0; i < this.nums.length; i++) {
    if (this.nums[i] === target) {
      count++;
      if (Math.floor(Math.random() * count) === 0) {
        result = i;
      }
    }
  }
  return result;
};

