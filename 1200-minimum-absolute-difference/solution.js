/**
 * @param {number[]} arr
 * @return {number[][]}
 */
var minimumAbsDifference = function(arr) {
    arr.sort((a, b) => a - b);

    let minGap = Infinity;
    for (let i = 1; i < arr.length; i++) {
        minGap = Math.min(minGap, arr[i] - arr[i - 1]);
    }

    const out = [];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] - arr[i - 1] === minGap) {
            out.push([arr[i - 1], arr[i]]);
        }
    }
    return out;
};
