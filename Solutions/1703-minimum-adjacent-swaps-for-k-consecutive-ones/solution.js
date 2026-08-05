/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMoves = function(nums, k) {
    const b = [];
    for (let i = 0; i < nums.length; i++) if (nums[i] === 1) b.push(i - b.length); // pos minus its rank
    const m = b.length;
    const pre = new Array(m + 1).fill(0);
    for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + b[i];
    let best = Infinity;
    for (let l = 0; l + k - 1 < m; l++) {
        const r = l + k - 1;
        const mid = (l + r) >> 1;
        const left = b[mid] * (mid - l) - (pre[mid] - pre[l]);
        const right = (pre[r + 1] - pre[mid + 1]) - b[mid] * (r - mid);
        best = Math.min(best, left + right);
    }
    return best;
};
