/**
 * @param {number[]} chargeTimes
 * @param {number[]} runningCosts
 * @param {number} budget
 * @return {number}
 */
// sliding window over consecutive robots. Maintain the running-cost sum and a
var maximumRobots = function(chargeTimes, runningCosts, budget) {
    const n = chargeTimes.length;
    const dq = new Array(n); // indices, chargeTimes decreasing
    let head = 0, tail = 0;
    let left = 0, sum = 0, ans = 0;
    for (let right = 0; right < n; right++) {
        sum += runningCosts[right];
        while (tail > head && chargeTimes[dq[tail - 1]] <= chargeTimes[right]) tail--;
        dq[tail++] = right;
        while (left <= right && chargeTimes[dq[head]] + (right - left + 1) * sum > budget) {
            if (dq[head] === left) head++;
            sum -= runningCosts[left];
            left++;
        }
        ans = Math.max(ans, right - left + 1);
    }
    return ans;
};
