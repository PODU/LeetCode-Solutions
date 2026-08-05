/**
 * @param {number[]} piles
 * @return {number}
 */
// sort descending; in each triple you take the 2nd-largest
var maxCoins = function(piles) {
    const p = [...piles].sort((a, b) => a - b);
    const n = p.length, third = n / 3;
    let sum = 0;
    // take every second pile from the top, stopping after n/3 picks
    for (let i = n - 2; i >= third; i -= 2) sum += p[i];
    return sum;
};
