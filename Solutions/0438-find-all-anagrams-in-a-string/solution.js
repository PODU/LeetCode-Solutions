/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function(s, p) {
    const n = s.length;
    const m = p.length;
    const res = [];
    if (m > n) return res;

    const A = 97; // 'a'
    const need = new Array(26).fill(0);
    const have = new Array(26).fill(0);

    for (let i = 0; i < m; i++) {
        need[p.charCodeAt(i) - A]++;
    }

    let matches = 0;
    for (let i = 0; i < 26; i++) {
        if (need[i] === have[i]) matches++;
    }

    for (let i = 0; i < n; i++) {
        const inC = s.charCodeAt(i) - A;
        if (have[inC] === need[inC]) matches--;
        have[inC]++;
        if (have[inC] === need[inC]) matches++;

        if (i >= m) {
            const outC = s.charCodeAt(i - m) - A;
            if (have[outC] === need[outC]) matches--;
            have[outC]--;
            if (have[outC] === need[outC]) matches++;
        }

        if (matches === 26) res.push(i - m + 1);
    }

    return res;
};
