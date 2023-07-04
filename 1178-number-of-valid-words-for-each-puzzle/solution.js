/**
 * @param {string[]} words
 * @param {string[]} puzzles
 * @return {number[]}
 */
// frequency map of word bitmasks. Per puzzle, enumerate all 2^6
var findNumOfValidWords = function(words, puzzles) {
    const wordCounts = new Map();
    for (const w of words) {
        let mask = 0;
        for (let i = 0; i < w.length; i++) {
            mask |= 1 << (w.charCodeAt(i) - 97);
        }
        wordCounts.set(mask, (wordCounts.get(mask) || 0) + 1);
    }

    return puzzles.map(p => {
        const first = 1 << (p.charCodeAt(0) - 97);
        let rest = 0;
        for (let i = 1; i < p.length; i++) {
            rest |= 1 << (p.charCodeAt(i) - 97);
        }

        let total = 0;
        let sub = rest;
        for (;;) {
            total += wordCounts.get(sub | first) || 0;
            if (sub === 0) break;
            sub = (sub - 1) & rest;
        }
        return total;
    });
};
