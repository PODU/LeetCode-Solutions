/**
 * @param {string} s
 * @return {string}
 */
var reverseOnlyLetters = function(s) {
    const isLetter = (ch) => /[a-zA-Z]/.test(ch);
    const arr = s.split('');
    let lo = 0, hi = arr.length - 1;
    while (lo < hi) {
        if (!isLetter(arr[lo])) {
            lo++;
        } else if (!isLetter(arr[hi])) {
            hi--;
        } else {
            const t = arr[lo]; arr[lo] = arr[hi]; arr[hi] = t;
            lo++;
            hi--;
        }
    }
    return arr.join('');
};
