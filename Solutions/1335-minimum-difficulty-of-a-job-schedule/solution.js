/**
 * @param {number[]} jobDifficulty
 * @param {number} d
 * @return {number}
 */
var minDifficulty = function(jobDifficulty, d) {
    const n = jobDifficulty.length;
    if (n < d) return -1;

    let prev = new Array(n + 1).fill(Infinity);
    prev[0] = 0;

    for (let day = 1; day <= d; day++) {
        const cur = new Array(n + 1).fill(Infinity);
        for (let i = day; i <= n; i++) {
            let mx = 0;
            for (let j = i; j >= day; j--) { // last day = jobs j-1 .. i-1
                mx = Math.max(mx, jobDifficulty[j - 1]);
                if (prev[j - 1] !== Infinity) {
                    cur[i] = Math.min(cur[i], prev[j - 1] + mx);
                }
            }
        }
        prev = cur;
    }
    return prev[n];
};
