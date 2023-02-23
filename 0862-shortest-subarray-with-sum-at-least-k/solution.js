/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// prefix sums P[0..n] plus a monotonic deque of indices with strictly
var shortestSubarray = function(nums, k) {
    const n = nums.length;
    // prefix sums fit in double precision (n <= 1e5, |num| <= 1e5)
    const P = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];

    const dq = new Int32Array(n + 1);
    let head = 0, tail = 0; // deque holds dq[head..tail-1]
    let best = n + 1;

    for (let j = 0; j <= n; j++) {
        while (head < tail && P[j] - P[dq[head]] >= k) {
            best = Math.min(best, j - dq[head]);
            head++;
        }
        while (head < tail && P[dq[tail - 1]] >= P[j]) {
            tail--;
        }
        dq[tail++] = j;
    }

    return best <= n ? best : -1;
};
