/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canThreePartsEqualSum = function(arr) {
    const total = arr.reduce((a, b) => a + b, 0);
    if (total % 3 !== 0) return false;
    const third = total / 3;

    let run = 0;
    let cuts = 0;
    for (let i = 0; i < arr.length; i++) {
        run += arr[i];
        if (cuts === 0 && run === third) {
            cuts = 1;
        } else if (cuts === 1 && run === 2 * third && i < arr.length - 1) {
            return true;
        }
    }
    return false;
};
