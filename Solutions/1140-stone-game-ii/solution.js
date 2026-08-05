/**
 * @param {number[]} piles
 * @return {number}
 */
var stoneGameII = function(piles) {
    const n = piles.length;
    const suffix = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + piles[i];

    const memo = new Map();
    const best = (i, M) => {
        if (i >= n) return 0;
        if (i + 2 * M >= n) return suffix[i]; // take everything
        const key = i * (n + 1) + M;
        if (memo.has(key)) return memo.get(key);

        let opponentBest = Infinity;
        for (let x = 1; x <= 2 * M; x++) {
            opponentBest = Math.min(opponentBest, best(i + x, Math.max(M, x)));
        }
        const result = suffix[i] - opponentBest;
        memo.set(key, result);
        return result;
    };
    return best(0, 1);
};
