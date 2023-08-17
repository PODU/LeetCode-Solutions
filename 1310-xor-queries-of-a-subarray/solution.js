/**
 * @param {number[]} arr
 * @param {number[][]} queries
 * @return {number[]}
 */
// prefix XOR; range [l, r] = prefix[r+1] ^ prefix[l]
var xorQueries = function(arr, queries) {
    const prefix = new Array(arr.length + 1).fill(0);
    for (let i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] ^ arr[i];
    }
    return queries.map(([l, r]) => prefix[r + 1] ^ prefix[l]);
};
