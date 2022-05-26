/**
 * @param {number[]} numbers - 1-indexed array sorted in non-decreasing order
 * @param {number} target
 * @return {number[]} 1-indexed positions [i, j] of the two numbers
 */
var twoSum = function(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) {
      return [left + 1, right + 1];
    }
    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
};
