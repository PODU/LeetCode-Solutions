/**
 * @param {string} pressedKeys
 * @return {number}
 */
var countTexts = function(pressedKeys) {
    const MOD = 1000000007n;
    const ways = (L, m) => {
        const f = new Array(L + 1).fill(0n);
        f[0] = 1n;
        for (let i = 1; i <= L; i++) {
            let s = 0n;
            for (let j = 1; j <= m && j <= i; j++) s += f[i - j];
            f[i] = s % MOD;
        }
        return f[L];
    };
    let ans = 1n;
    let i = 0;
    const s = pressedKeys;
    while (i < s.length) {
        let j = i;
        while (j < s.length && s[j] === s[i]) j++;
        const L = j - i;
        const m = (s[i] === '7' || s[i] === '9') ? 4 : 3;
        ans = (ans * ways(L, m)) % MOD;
        i = j;
    }
    return Number(ans);
};
