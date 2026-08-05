/**
 * @param {number[][]} students
 * @param {number[][]} mentors
 * @return {number}
 */
var maxCompatibilitySum = function(students, mentors) {
    const m = students.length, n = students[0].length;
    const score = Array.from({ length: m }, () => new Array(m).fill(0));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < m; j++) {
            let s = 0;
            for (let k = 0; k < n; k++) if (students[i][k] === mentors[j][k]) s++;
            score[i][j] = s;
        }
    }
    const FULL = 1 << m;
    const dp = new Int32Array(FULL).fill(-1);
    dp[0] = 0;
    for (let mask = 0; mask < FULL; mask++) {
        if (dp[mask] < 0) continue;
        let i = 0, t = mask;
        while (t) { i += t & 1; t >>= 1; } // student index = popcount(mask)
        if (i >= m) continue;
        for (let j = 0; j < m; j++) {
            if (mask & (1 << j)) continue;
            const nm = mask | (1 << j);
            const v = dp[mask] + score[i][j];
            if (v > dp[nm]) dp[nm] = v;
        }
    }
    return dp[FULL - 1];
};
