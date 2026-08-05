/**
 * @param {number[]} obstacles
 * @return {number[]}
 */
var longestObstacleCourseAtEachPosition = function(obstacles) {
    const n = obstacles.length;
    const ans = new Array(n);
    const tails = []; // non-decreasing
    let len = 0;
    for (let i = 0; i < n; i++) {
        const x = obstacles[i];
        // upper bound: first index with tails[idx] > x
        let lo = 0, hi = len;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (tails[mid] > x) hi = mid;
            else lo = mid + 1;
        }
        tails[lo] = x;
        if (lo === len) len++;
        ans[i] = lo + 1;
    }
    return ans;
};
