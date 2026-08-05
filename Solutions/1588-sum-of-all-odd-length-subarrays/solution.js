/**
 * @param {number[]} arr
 * @return {number}
 */
var sumOddLengthSubarrays = function(arr) {
    const n = arr.length;
    let sum = 0;
    for (let i = 0; i < n; i++) {
        const count = (i + 1) * (n - i);
        sum += Math.ceil(count / 2) * arr[i];
    }
    return sum;
};
