/**
 * @param {number[]} slices
 * @return {number}
 */
var maxSizeSlices = function(slices) {
    const total = slices.length;
    const picks = total / 3;

    // max sum picking `picks` non-adjacent from linear arr
    const linear = (arr) => {
        const m = arr.length;
        // dp[i][j]: first i items, j picked, item i-1 free or taken
        let prev2 = new Array(picks + 1).fill(-Infinity); // i-2 row
        let prev1 = new Array(picks + 1).fill(-Infinity); // i-1 row
        prev2[0] = 0;
        prev1[0] = 0;
        if (m > 0) prev1[1] = arr[0];

        for (let i = 2; i <= m; i++) {
            const cur = new Array(picks + 1).fill(-Infinity);
            cur[0] = 0;
            for (let j = 1; j <= picks; j++) {
                cur[j] = Math.max(prev1[j], prev2[j - 1] + arr[i - 1]);
            }
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1[picks];
    };

    return Math.max(linear(slices.slice(1)), linear(slices.slice(0, -1)));
};
