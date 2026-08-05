/**
 * @param {number[]} stones
 * @return {number[]}
 */
var numMovesStonesII = function(stones) {
    stones.sort((a, b) => a - b);
    const n = stones.length;

    const span1 = stones[n - 1] - stones[1] + 1;
    const span2 = stones[n - 2] - stones[0] + 1;
    const max = Math.max(span1, span2) - (n - 1);

    let min = Infinity;
    let i = 0;
    for (let j = 0; j < n; j++) {
        while (stones[j] - stones[i] + 1 > n) i++;
        const inWindow = j - i + 1;
        if (inWindow === n - 1 && stones[j] - stones[i] + 1 === n - 1) {
            min = Math.min(min, 2);
        } else {
            min = Math.min(min, n - inWindow);
        }
    }
    return [min, max];
};
