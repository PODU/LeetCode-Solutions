/**
 * @param {number[]} arr
 * @return {number[]}
 */
// right-to-left running max
var replaceElements = function(arr) {
    let maxRight = -1;
    for (let i = arr.length - 1; i >= 0; i--) {
        const current = arr[i];
        arr[i] = maxRight;
        if (current > maxRight) maxRight = current;
    }
    return arr;
};
