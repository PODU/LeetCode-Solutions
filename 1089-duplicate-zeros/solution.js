/**
 * @param {number[]} arr
 * @return {void} Do not return anything, modify arr in-place instead.
 */
// count zeros to find where the virtual (extended) array ends,
var duplicateZeros = function(arr) {
    const n = arr.length;
    let zeros = 0;
    for (const v of arr) {
        if (v === 0) zeros++;
    }

    let i = n - 1; // read pointer
    let j = n + zeros - 1; // write pointer in the virtual extended array
    while (i >= 0) {
        if (j < n) arr[j] = arr[i];
        if (arr[i] === 0) {
            j--;
            if (j < n) arr[j] = 0;
        }
        i--;
        j--;
    }
};
