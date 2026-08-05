/**
 * @param {string} s
 * @return {number}
 */
// greedy two-pointer. Repeatedly take the leftmost remaining character
var minMovesToMakePalindrome = function(s) {
    const arr = [...s];
    let moves = 0;
    while (arr.length > 1) {
        let j = arr.length - 1;
        while (j > 0 && arr[j] !== arr[0]) j--;
        if (j === 0) {
            // arr[0] is the middle character; nudge it inward
            const t = arr[0]; arr[0] = arr[1]; arr[1] = t;
            moves++;
        } else {
            moves += arr.length - 1 - j;
            arr.splice(j, 1);
            arr.splice(0, 1);
        }
    }
    return moves;
};
