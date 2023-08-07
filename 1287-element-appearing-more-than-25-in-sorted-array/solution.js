/**
 * @param {number[]} arr
 * @return {number}
 */
var findSpecialInteger = function(arr) {
    const quarter = Math.floor(arr.length / 4);
    for (let i = 0; i + quarter < arr.length; i++) {
        if (arr[i] === arr[i + quarter]) return arr[i];
    }
    return arr[0];
};
