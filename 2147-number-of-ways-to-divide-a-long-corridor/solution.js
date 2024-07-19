/**
 * @param {string} corridor
 * @return {number}
 */
// each section must hold exactly two seats, so the total seat count must be
var numberOfWays = function(corridor) {
    const idx = [];
    for (let i = 0; i < corridor.length; i++) if (corridor[i] === 'S') idx.push(i);
    const s = idx.length;
    if (s === 0 || s % 2 !== 0) return 0;
    const MOD = 1000000007n;
    let ways = 1n;
    for (let i = 2; i < s; i += 2) ways = ways * BigInt(idx[i] - idx[i - 1]) % MOD;
    return Number(ways);
};
