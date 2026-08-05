/**
 * @param {string[]} words
 * @return {number[]}
 */
var sumPrefixScores = function(words) {
    const root = { c: {}, cnt: 0 };
    for (const w of words) {
        let node = root;
        for (const ch of w) {
            if (!node.c[ch]) node.c[ch] = { c: {}, cnt: 0 };
            node = node.c[ch];
            node.cnt++;
        }
    }
    return words.map(w => {
        let node = root, sum = 0;
        for (const ch of w) { node = node.c[ch]; sum += node.cnt; }
        return sum;
    });
};
