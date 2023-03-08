/**
 * @param {number[]} aliceSizes
 * @param {number[]} bobSizes
 * @return {number[]}
 */
// if Alice gives a and receives b, then sumA - a + b = sumB + a - b,
var fairCandySwap = function(aliceSizes, bobSizes) {
    const sumA = aliceSizes.reduce((s, v) => s + v, 0);
    const sumB = bobSizes.reduce((s, v) => s + v, 0);
    const delta = (sumB - sumA) / 2;

    const bobSet = new Set(bobSizes);
    for (const a of aliceSizes) {
        if (bobSet.has(a + delta)) return [a, a + delta];
    }
    return []; // unreachable: solution guaranteed
};
