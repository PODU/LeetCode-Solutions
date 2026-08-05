/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findKthLargest = function (nums, k) {
  const n = nums.length;

  const siftDown = (start, end) => {
    let i = start;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let largest = i;
      if (l <= end && nums[l] > nums[largest]) largest = l;
      if (r <= end && nums[r] > nums[largest]) largest = r;
      if (largest === i) break;
      [nums[i], nums[largest]] = [nums[largest], nums[i]];
      i = largest;
    }
  };

  for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(i, n - 1);

  let end = n - 1;
  for (let i = 0; i < k - 1; i++) {
    [nums[0], nums[end]] = [nums[end], nums[0]];
    end--;
    siftDown(0, end);
  }
  return nums[0];
};
