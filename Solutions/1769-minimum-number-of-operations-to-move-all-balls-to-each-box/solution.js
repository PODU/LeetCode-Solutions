/**
 * @param {string} boxes
 * @return {number[]}
 */
var minOperations = function(boxes) {
    const n = boxes.length;
    const ans = new Array(n).fill(0);
    let count = 0, cost = 0;
    for (let i = 0; i < n; i++) {
        ans[i] += cost;
        count += boxes[i] === '1' ? 1 : 0;
        cost += count; // each existing ball moves one more step
    }
    count = 0; cost = 0;
    for (let i = n - 1; i >= 0; i--) {
        ans[i] += cost;
        count += boxes[i] === '1' ? 1 : 0;
        cost += count;
    }
    return ans;
};
