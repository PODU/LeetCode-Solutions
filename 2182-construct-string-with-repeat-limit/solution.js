/**
 * @param {string} s
 * @param {number} repeatLimit
 * @return {string}
 */
var repeatLimitedString = function(s, repeatLimit) {
    const cnt = new Array(26).fill(0);
    for (const ch of s) cnt[ch.charCodeAt(0) - 97]++;
    const out = [];
    let i = 25;
    while (i >= 0) {
        if (cnt[i] === 0) { i--; continue; }
        const use = Math.min(cnt[i], repeatLimit);
        out.push(String.fromCharCode(97 + i).repeat(use));
        cnt[i] -= use;
        if (cnt[i] > 0) {
            // need a filler from the next-largest available letter
            let j = i - 1;
            while (j >= 0 && cnt[j] === 0) j--;
            if (j < 0) break;
            out.push(String.fromCharCode(97 + j));
            cnt[j]--;
        } else {
            i--;
        }
    }
    return out.join('');
};
