/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
var divisorSubstrings = function(num, k) {
    const s = String(num);
    let cnt = 0;
    for (let i = 0; i + k <= s.length; i++) {
        const v = Number(s.slice(i, i + k));
        if (v !== 0 && num % v === 0) cnt++;
    }
    return cnt;
};
