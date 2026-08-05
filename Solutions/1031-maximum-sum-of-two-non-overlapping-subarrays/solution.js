/**
 * @param {number[]} nums
 * @param {number} firstLen
 * @param {number} secondLen
 * @return {number}
 */
var maxSumTwoNoOverlap = function(nums, firstLen, secondLen) {
    const n = nums.length;
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

    const solve = (lenA, lenB) => {
        // A strictly before B
        let bestA = 0;
        let best = 0;
        for (let bEnd = lenA + lenB; bEnd <= n; bEnd++) {
            const aEnd = bEnd - lenB;
            bestA = Math.max(bestA, prefix[aEnd] - prefix[aEnd - lenA]);
            best = Math.max(best, bestA + prefix[bEnd] - prefix[bEnd - lenB]);
        }
        return best;
    };

    return Math.max(solve(firstLen, secondLen), solve(secondLen, firstLen));
};
