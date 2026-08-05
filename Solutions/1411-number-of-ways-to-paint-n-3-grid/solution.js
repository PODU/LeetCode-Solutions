/**
 * @param {number} n
 * @return {number}
 */
var numOfWays = function(n) {
    const MOD = 1000000007n;
    let two = 6n; // xyx patterns
    let three = 6n; // xyz patterns
    for (let row = 1; row < n; row++) {
        const nextTwo = (3n * two + 2n * three) % MOD;
        const nextThree = (2n * two + 2n * three) % MOD;
        two = nextTwo;
        three = nextThree;
    }
    return Number((two + three) % MOD);
};
