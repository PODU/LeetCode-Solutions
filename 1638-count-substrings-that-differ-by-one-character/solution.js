/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var countSubstrings = function(s, t) {
    const n = s.length, m = t.length;
    let res = 0;
    const walk = (si, sj) => {
        const L = Math.min(n - si, m - sj);
        let leftRun = 0;
        const left = new Int32Array(L);
        for (let p = 0; p < L; p++) {
            left[p] = leftRun;
            leftRun = s[si + p] === t[sj + p] ? leftRun + 1 : 0;
        }
        let rightRun = 0;
        for (let p = L - 1; p >= 0; p--) {
            if (s[si + p] !== t[sj + p]) {
                res += (left[p] + 1) * (rightRun + 1);
                rightRun = 0;
            } else {
                rightRun++;
            }
        }
    };
    for (let si = 0; si < n; si++) walk(si, 0);
    for (let sj = 1; sj < m; sj++) walk(0, sj);
    return res;
};
