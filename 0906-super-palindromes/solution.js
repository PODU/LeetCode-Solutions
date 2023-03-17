/**
 * @param {string} left
 * @param {string} right
 * @return {number}
 */
// enumerate palindromic roots r built from a half of up to 5 digits
var superpalindromesInRange = function(left, right) {
    const lo = BigInt(left);
    const hi = BigInt(right);

    const isPal = (str) => {
        for (let i = 0, j = str.length - 1; i < j; i++, j--) {
            if (str[i] !== str[j]) return false;
        }
        return true;
    };

    let count = 0;
    const LIMIT = 100000; // halves up to 5 digits -> roots up to 10 digits

    for (let half = 1; half < LIMIT; half++) {
        const s = String(half);
        const root = BigInt(s + s.slice(0, -1).split('').reverse().join(''));
        const sq = root * root;
        if (sq > hi) break;
        if (sq >= lo && isPal(sq.toString())) count++;
    }
    // even-length palindromic roots
    for (let half = 1; half < LIMIT; half++) {
        const s = String(half);
        const root = BigInt(s + s.split('').reverse().join(''));
        const sq = root * root;
        if (sq > hi) break;
        if (sq >= lo && isPal(sq.toString())) count++;
    }
    return count;
};
