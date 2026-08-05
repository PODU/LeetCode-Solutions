/**
 * @param {number[]} balls
 * @return {number}
 */
// enumerate per color how many go to box 1 (DFS, k <= 8, count <= 6
var getProbability = function(balls) {
    const k = balls.length;
    const total = balls.reduce((a, b) => a + b, 0);
    const half = total / 2;
    const maxB = Math.max(...balls);
    const C = Array.from({ length: maxB + 1 }, () => new Array(maxB + 1).fill(0));
    for (let i = 0; i <= maxB; i++) {
        C[i][0] = 1;
        for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + (C[i - 1][j] || 0);
    }
    let valid = 0, all = 0;
    const dfs = (i, cnt1, d1, d2, ways) => {
        if (cnt1 > half) return;
        if (i === k) {
            if (cnt1 === half) {
                all += ways;
                if (d1 === d2) valid += ways;
            }
            return;
        }
        const b = balls[i];
        for (let x = 0; x <= b; x++) {
            dfs(i + 1, cnt1 + x, d1 + (x > 0 ? 1 : 0), d2 + (x < b ? 1 : 0), ways * C[b][x]);
        }
    };
    dfs(0, 0, 0, 0, 1);
    return valid / all;
};
