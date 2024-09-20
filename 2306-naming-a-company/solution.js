/**
 * @param {string[]} ideas
 * @return {number}
 */
var distinctNames = function(ideas) {
    const groups = Array.from({ length: 26 }, () => new Set());
    for (const w of ideas) groups[w.charCodeAt(0) - 97].add(w.slice(1));
    let total = 0;
    for (let a = 0; a < 26; a++) {
        for (let b = a + 1; b < 26; b++) {
            if (groups[a].size === 0 || groups[b].size === 0) continue;
            let common = 0;
            const [small, large] = groups[a].size < groups[b].size ? [groups[a], groups[b]] : [groups[b], groups[a]];
            for (const suf of small) if (large.has(suf)) common++;
            const uniqA = groups[a].size - common, uniqB = groups[b].size - common;
            total += 2 * uniqA * uniqB;
        }
    }
    return total;
};
