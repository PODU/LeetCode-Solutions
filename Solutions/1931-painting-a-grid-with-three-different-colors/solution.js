/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var colorTheGrid = function(m, n) {
    const MOD = 1000000007;
    const cols = [];
    const gen = (pattern, prev) => {
        if (pattern.length === m) { cols.push(pattern.slice()); return; }
        for (let c = 0; c < 3; c++) {
            if (c === prev) continue;
            pattern.push(c);
            gen(pattern, c);
            pattern.pop();
        }
    };
    gen([], -1);

    const S = cols.length;
    const compatible = Array.from({ length: S }, () => []);
    for (let i = 0; i < S; i++) {
        for (let j = 0; j < S; j++) {
            let ok = true;
            for (let r = 0; r < m; r++) if (cols[i][r] === cols[j][r]) { ok = false; break; }
            if (ok) compatible[i].push(j);
        }
    }

    let dp = new Array(S).fill(1); // first column: each state one way
    for (let col = 1; col < n; col++) {
        const next = new Array(S).fill(0);
        for (let i = 0; i < S; i++) {
            if (dp[i] === 0) continue;
            for (const j of compatible[i]) {
                next[j] = (next[j] + dp[i]) % MOD;
            }
        }
        dp = next;
    }
    let ans = 0;
    for (let i = 0; i < S; i++) ans = (ans + dp[i]) % MOD;
    return ans;
};
