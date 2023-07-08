/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var kConcatenationMaxSum = function(arr, k) {
    const MOD = 1000000007;

    const kadane = (copies) => {
        let best = 0;
        let run = 0;
        for (let c = 0; c < copies; c++) {
            for (const v of arr) {
                run = Math.max(v, run + v);
                best = Math.max(best, run);
            }
        }
        return best;
    };

    const total = arr.reduce((a, b) => a + b, 0);

    let answer;
    if (k === 1) {
        answer = kadane(1);
    } else {
        answer = kadane(2) + (total > 0 ? (k - 2) * total : 0);
    }
    return answer % MOD;
};
