/**
 * @param {number[]} arr
 * @return {string}
 */
// brute force all 24 permutations, validate, keep the maximum in
var largestTimeFromDigits = function(arr) {
    let best = -1;
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            for (let k = 0; k < 4; k++) {
                if (i === j || i === k || j === k) continue;
                const l = 6 - i - j - k;
                const hours = arr[i] * 10 + arr[j];
                const minutes = arr[k] * 10 + arr[l];
                if (hours < 24 && minutes < 60) {
                    best = Math.max(best, hours * 60 + minutes);
                }
            }
        }
    }
    if (best === -1) return '';
    const hh = String(Math.floor(best / 60)).padStart(2, '0');
    const mm = String(best % 60).padStart(2, '0');
    return hh + ':' + mm;
};
