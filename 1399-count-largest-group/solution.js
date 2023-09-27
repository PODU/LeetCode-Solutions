/**
 * @param {number} n
 * @return {number}
 */
// tally digit sums; count max occurrences
var countLargestGroup = function(n) {
    const groups = new Array(37).fill(0);
    for (let v = 1; v <= n; v++) {
        let sum = 0, x = v;
        while (x > 0) {
            sum += x % 10;
            x = Math.floor(x / 10);
        }
        groups[sum]++;
    }
    const max = Math.max(...groups);
    return groups.filter(g => g === max).length;
};
