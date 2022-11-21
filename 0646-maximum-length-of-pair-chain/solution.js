/**
 * @param {number[][]} pairs
 * @return {number}
 */
var findLongestChain = function(pairs) {
    pairs.sort((a, b) => a[1] - b[1]);

    let count = 0;
    let end = -Infinity;
    for (const [first, second] of pairs) {
        if (first > end) {
            count++;
            end = second;
        }
    }

    return count;
};
