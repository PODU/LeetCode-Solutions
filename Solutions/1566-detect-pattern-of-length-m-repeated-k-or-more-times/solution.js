/**
 * @param {number[]} arr
 * @param {number} m
 * @param {number} k
 * @return {boolean}
 */
var containsPattern = function(arr, m, k) {
    const need = m * (k - 1);
    let run = 0;
    for (let i = 0; i + m < arr.length; i++) {
        run = arr[i] === arr[i + m] ? run + 1 : 0;
        if (run === need) return true;
    }
    return false;
};
