/**
 * @param {number} n
 * @param {number} firstPlayer
 * @param {number} secondPlayer
 * @return {number[]}
 */
var earliestAndLatest = function(n, firstPlayer, secondPlayer) {
    const memo = new Map();
    const dp = (N, f, s) => {
        if (f > s) [f, s] = [s, f];
        if (f + s === N + 1) return [1, 1];
        if (f + s > N + 1) { const nf = N + 1 - s, ns = N + 1 - f; f = nf; s = ns; }
        const key = N * 1000 + f * 100 + s; // f,s <= 28, fits
        if (memo.has(key)) return memo.get(key);

        const half = (N + 1) >> 1;
        let earliest = Infinity, latest = 0;
        if (s <= half) {
            for (let i = 0; i < f; i++) {
                for (let j = 0; j < s - f; j++) {
                    const [e, l] = dp(half, i + 1, i + j + 2);
                    if (e + 1 < earliest) earliest = e + 1;
                    if (l + 1 > latest) latest = l + 1;
                }
            }
        } else {
            const mMir = N + 1 - s; // mirror of s on the left
            for (let i = 0; i < f; i++) {
                for (let j = 0; j < mMir - f; j++) {
                    const sPos = (half - mMir) + i + j + 2;
                    const [e, l] = dp(half, i + 1, sPos);
                    if (e + 1 < earliest) earliest = e + 1;
                    if (l + 1 > latest) latest = l + 1;
                }
            }
        }
        const res = [earliest, latest];
        memo.set(key, res);
        return res;
    };
    return dp(n, firstPlayer, secondPlayer);
};
