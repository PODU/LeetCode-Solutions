/**
 * @param {string} num
 * @return {boolean}
 */
// tally how many times each digit 0..9 appears, then verify that digit i
var digitCount = function(num) {
    const cnt = new Array(10).fill(0);
    for (const ch of num) cnt[ch.charCodeAt(0) - 48]++;
    for (let i = 0; i < num.length; i++) {
        if (cnt[i] !== num.charCodeAt(i) - 48) return false;
    }
    return true;
};
