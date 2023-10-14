/**
 * @param {number[]} arr
 * @return {number}
 */
var countTriplets = function(arr) {
    const n = arr.length;
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ arr[i];

    let count = 0;
    for (let i = 0; i < n; i++) {
        for (let t = i + 1; t <= n; t++) {
            if (prefix[i] === prefix[t]) count += t - i - 1;
        }
    }
    return count;
};
