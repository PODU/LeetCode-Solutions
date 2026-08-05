/**
 * @param {string[]} wordlist
 * @param {string[]} queries
 * @return {string[]}
 */
// three lookups built in one pass over the wordlist: exact set,
var spellchecker = function(wordlist, queries) {
    const devowel = (s) => s.replace(/[aeiou]/g, '*');

    const exact = new Set(wordlist);
    const lower = new Map();
    const vowel = new Map();

    for (const w of wordlist) {
        const lw = w.toLowerCase();
        if (!lower.has(lw)) lower.set(lw, w);
        const dv = devowel(lw);
        if (!vowel.has(dv)) vowel.set(dv, w);
    }

    return queries.map(q => {
        if (exact.has(q)) return q;
        const lq = q.toLowerCase();
        if (lower.has(lq)) return lower.get(lq);
        const dq = devowel(lq);
        if (vowel.has(dq)) return vowel.get(dq);
        return '';
    });
};
