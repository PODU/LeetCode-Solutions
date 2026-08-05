/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var minSumOfLengths = function(arr, target) {
    const n = arr.length, INF = Infinity;
    const best = new Array(n).fill(INF);
    let sum = 0, l = 0, ans = INF, bestSoFar = INF;
    for (let r = 0; r < n; r++) {
        sum += arr[r];
        while (sum > target) sum -= arr[l++];
        if (sum === target) {
            const len = r - l + 1;
            if (l > 0 && best[l - 1] !== INF) ans = Math.min(ans, len + best[l - 1]);
            bestSoFar = Math.min(bestSoFar, len);
        }
        best[r] = bestSoFar;
    }
    return ans === INF ? -1 : ans;
};
