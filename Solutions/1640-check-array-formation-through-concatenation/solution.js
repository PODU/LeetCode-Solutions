/**
 * @param {number[]} arr
 * @param {number[][]} pieces
 * @return {boolean}
 */
// since all integers are distinct, map each piece by its first value
var canFormArray = function(arr, pieces) {
    const byFirst = new Map();
    for (const p of pieces) byFirst.set(p[0], p);
    let i = 0;
    while (i < arr.length) {
        const piece = byFirst.get(arr[i]);
        if (!piece) return false;
        for (const v of piece) {
            if (arr[i] !== v) return false;
            i++;
        }
    }
    return true;
};
