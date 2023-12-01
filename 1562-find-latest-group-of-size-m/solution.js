/**
 * @param {number[]} arr
 * @param {number} m
 * @return {number}
 */
var findLatestStep = function(arr, m) {
    const n = arr.length;
    const len = new Int32Array(n + 2);
    let count = 0, ans = -1;
    for (let step = 1; step <= n; step++) {
        const p = arr[step - 1];
        const left = len[p - 1], right = len[p + 1];
        const total = left + right + 1;
        len[p - left] = total;
        len[p + right] = total;
        if (left === m) count--;
        if (right === m) count--;
        if (total === m) count++;
        if (count > 0) ans = step;
    }
    return ans;
};
