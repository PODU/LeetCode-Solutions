/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function(nums, k) {
    const n = nums.length;
    const result = [];
    const deque = new Int32Array(n); // stores indices, monotonic decreasing values
    let head = 0;
    let tail = 0; // [head, tail) is the active range

    for (let i = 0; i < n; i++) {
        // drop indices that slid out of the window on the left
        if (head < tail && deque[head] <= i - k) {
            head++;
        }
        // drop smaller values from the back to keep the deque decreasing
        while (head < tail && nums[deque[tail - 1]] <= nums[i]) {
            tail--;
        }
        deque[tail++] = i;

        if (i >= k - 1) {
            result.push(nums[deque[head]]);
        }
    }

    return result;
};
