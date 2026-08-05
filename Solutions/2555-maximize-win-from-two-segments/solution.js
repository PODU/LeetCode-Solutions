/**
 * @param {number[]} prizePositions
 * @param {number} k
 * @return {number}
 */
// for every prize as the right endpoint of a length-k segment, a sliding window finds how
var maximizeWin = function(prizePositions, k) {
    const n = prizePositions.length;
    const best = new Array(n + 1).fill(0); // best[i] = max prizes in one segment among first i prizes
    let left = 0, ans = 0;
    for (let right = 0; right < n; right++) {
        while (prizePositions[right] - prizePositions[left] > k) left++;
        const windowCount = right - left + 1;
        ans = Math.max(ans, windowCount + best[left]); // best segment ending before `left`
        best[right + 1] = Math.max(best[right], windowCount);
    }
    return ans;
};
