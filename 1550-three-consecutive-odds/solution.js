/**
 * @param {number[]} arr
 * @return {boolean}
 */
var threeConsecutiveOdds = function(arr) {
    let run = 0;
    for (const x of arr) {
        run = x % 2 === 1 ? run + 1 : 0;
        if (run === 3) return true;
    }
    return false;
};
