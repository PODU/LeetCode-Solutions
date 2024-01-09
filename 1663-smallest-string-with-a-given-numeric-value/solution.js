/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
// fill with 'a's, then from the right raise letters to 'z' until the
var getSmallestString = function(n, k) {
    const arr = new Array(n).fill(1); // all 'a' (value 1)
    let remaining = k - n; // extra to distribute
    let i = n - 1;
    while (remaining > 0) {
        const add = Math.min(25, remaining); // raise this position toward 'z'
        arr[i] += add;
        remaining -= add;
        i--;
    }
    return arr.map(v => String.fromCharCode(96 + v)).join('');
};
