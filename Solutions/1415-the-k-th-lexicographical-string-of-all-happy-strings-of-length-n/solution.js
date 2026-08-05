/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getHappyString = function(n, k) {
    const block = 1 << (n - 1); // strings per first letter
    if (k > 3 * block) return '';

    const letters = 'abc';
    let idx = Math.floor((k - 1) / block);
    let out = letters[idx];
    let rem = (k - 1) % block;

    for (let i = 1; i < n; i++) {
        const half = 1 << (n - 1 - i);
        const options = letters.split('').filter(ch => ch !== out[i - 1]);
        if (rem < half) {
            out += options[0];
        } else {
            out += options[1];
            rem -= half;
        }
    }
    return out;
};
