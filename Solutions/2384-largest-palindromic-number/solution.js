/**
 * @param {string} num
 * @return {string}
 */
var largestPalindromic = function(num) {
    const cnt = new Array(10).fill(0);
    for (const ch of num) cnt[ch.charCodeAt(0) - 48]++;
    let half = '';
    for (let d = 9; d >= 0; d--) {
        let pairs = cnt[d] >> 1;
        while (pairs-- > 0) {
            if (half === '' && d === 0) break; // no leading zero
            half += d;
        }
    }
    let mid = '';
    for (let d = 9; d >= 0; d--) {
        if (cnt[d] % 2 === 1) { mid = String(d); break; }
    }
    if (half === '') return mid === '' ? '0' : mid;
    return half + mid + half.split('').reverse().join('');
};
