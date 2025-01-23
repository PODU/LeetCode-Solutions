/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
// in a circular array, all length-k subarray sums are equal iff arr[i] == arr[i+k] for every
var makeSubKSumEqual = function(arr, k) {
    const n = arr.length;
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    const g = gcd(n, k);
    let ops = 0;
    for (let start = 0; start < g; start++) {
        const group = [];
        for (let i = start; i < n; i += g) group.push(arr[i]);
        group.sort((a, b) => a - b);
        const median = group[group.length >> 1];
        for (const v of group) ops += Math.abs(v - median);
    }
    return ops;
};
