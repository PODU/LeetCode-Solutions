/**
 * @param {number[]} aliceValues
 * @param {number[]} bobValues
 * @return {number}
 */
var stoneGameVI = function(aliceValues, bobValues) {
    const n = aliceValues.length;
    const idx = Array.from({ length: n }, (_, i) => i);
    idx.sort((a, b) => (bobValues[b] + aliceValues[b]) - (bobValues[a] + aliceValues[a]));
    let alice = 0, bob = 0;
    for (let r = 0; r < n; r++) {
        if (r % 2 === 0) alice += aliceValues[idx[r]];
        else bob += bobValues[idx[r]];
    }
    return alice > bob ? 1 : alice < bob ? -1 : 0;
};
