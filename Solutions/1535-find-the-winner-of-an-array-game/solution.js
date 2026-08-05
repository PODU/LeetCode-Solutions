/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
// one pass with the current champion and its win streak; the
var getWinner = function(arr, k) {
    let champ = arr[0], streak = 0;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > champ) {
            champ = arr[i];
            streak = 1;
        } else {
            streak++;
        }
        if (streak === k) return champ;
    }
    return champ;
};
