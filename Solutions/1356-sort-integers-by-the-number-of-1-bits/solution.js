/**
 * @param {number[]} arr
 * @return {number[]}
 */
// comparator on bit counts
var sortByBits = function(arr) {
    const popcount = (x) => {
        let count = 0;
        while (x) { x &= x - 1; count++; }
        return count;
    };
    return arr.sort((a, b) => popcount(a) - popcount(b) || a - b);
};
