/**
 * @param {number} n
 * @param {string} s1
 * @param {string} s2
 * @param {string} evil
 * @return {number}
 */
var findGoodStrings = function(n, s1, s2, evil) {
    const MOD = 1000000007;
    const m = evil.length;

    const fail = new Int32Array(m);
    for (let i = 1; i < m; i++) {
        let k = fail[i - 1];
        while (k > 0 && evil[i] !== evil[k]) k = fail[k - 1];
        if (evil[i] === evil[k]) k++;
        fail[i] = k;
    }
    const go = Array.from({ length: m }, () => new Int32Array(26));
    for (let state = 0; state < m; state++) {
        for (let c = 0; c < 26; c++) {
            let k = state;
            while (k > 0 && evil.charCodeAt(k) - 97 !== c) k = fail[k - 1];
            if (evil.charCodeAt(k) - 97 === c) k++;
            go[state][c] = k;
        }
    }

    // count valid strings of length n that are <= bound
    const count = (bound) => {
        const memo = Array.from({ length: n }, () => new Float64Array(m).fill(-1));
        const dp = (pos, state, tight) => {
            if (state === m) return 0;
            if (pos === n) return 1;
            if (!tight && memo[pos][state] >= 0) return memo[pos][state];

            const limit = tight ? bound.charCodeAt(pos) - 97 : 25;
            let total = 0;
            for (let c = 0; c <= limit; c++) {
                total = (total + dp(pos + 1, go[state][c], tight && c === limit)) % MOD;
            }
            if (!tight) memo[pos][state] = total;
            return total;
        };
        return dp(0, 0, true);
    };

    const contains = (str) => {
        let state = 0;
        for (const ch of str) {
            state = go[state][ch.charCodeAt(0) - 97];
            if (state === m) return true;
        }
        return false;
    };

    const high = count(s2);
    const low = count(s1);
    const s1Valid = contains(s1) ? 0 : 1;
    return ((high - low + s1Valid) % MOD + MOD) % MOD;
};
