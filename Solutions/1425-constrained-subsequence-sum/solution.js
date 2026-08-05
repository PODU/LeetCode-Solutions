/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var constrainedSubsetSum = function(nums, k) {
    const n = nums.length;
    const dp = new Array(n);
    const deque = []; // indices, dp decreasing
    let head = 0;
    let best = -Infinity;

    for (let i = 0; i < n; i++) {
        while (head < deque.length && deque[head] < i - k) head++;
        const carry = head < deque.length ? Math.max(0, dp[deque[head]]) : 0;
        dp[i] = nums[i] + carry;
        best = Math.max(best, dp[i]);
        while (head < deque.length && dp[deque[deque.length - 1]] <= dp[i]) {
            deque.pop();
        }
        deque.push(i);
    }
    return best;
};
