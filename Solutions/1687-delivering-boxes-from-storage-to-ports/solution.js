/**
 * @param {number[][]} boxes
 * @param {number} portsCount
 * @param {number} maxBoxes
 * @param {number} maxWeight
 * @return {number}
 */
var boxDelivering = function(boxes, portsCount, maxBoxes, maxWeight) {
    const n = boxes.length;
    const preW = new Array(n + 1).fill(0);
    const preC = new Array(n + 1).fill(0); // prefix count of adjacent port changes
    for (let i = 0; i < n; i++) {
        preW[i + 1] = preW[i] + boxes[i][1];
        preC[i + 1] = preC[i] + (i > 0 && boxes[i][0] !== boxes[i - 1][0] ? 1 : 0);
    }
    const dp = new Array(n + 1).fill(Infinity);
    dp[0] = 0;
    const f = j => dp[j] - preC[j + 1]; // value to minimize
    const deque = [0];
    let head = 0;
    for (let i = 1; i <= n; i++) {
        // drop j that violate box-count or weight limits (j must satisfy i-j<=maxBoxes and weight ok)
        while (head < deque.length && (i - deque[head] > maxBoxes || preW[i] - preW[deque[head]] > maxWeight)) head++;
        dp[i] = preC[i] + 2 + f(deque[head]);
        while (deque.length > head && f(deque[deque.length - 1]) >= f(i)) deque.pop();
        deque.push(i);
    }
    return dp[n];
};
