/**
 * @param {string[]} startWords
 * @param {string[]} targetWords
 * @return {number}
 */
var wordCount = function(startWords, targetWords) {
    const starts = new Set();
    for (const w of startWords) {
        let mask = 0;
        for (const c of w) mask |= 1 << (c.charCodeAt(0) - 97);
        starts.add(mask);
    }
    let cnt = 0;
    for (const t of targetWords) {
        let mask = 0;
        for (const c of t) mask |= 1 << (c.charCodeAt(0) - 97);
        for (const c of t) {
            if (starts.has(mask ^ (1 << (c.charCodeAt(0) - 97)))) { cnt++; break; }
        }
    }
    return cnt;
};
