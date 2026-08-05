/**
 * @param {string} text
 * @return {number}
 */
var maxRepOpt1 = function(text) {
    const total = new Map();
    for (const ch of text) total.set(ch, (total.get(ch) || 0) + 1);

    const runs = []; // [char, start, length]
    let i = 0;
    while (i < text.length) {
        let j = i;
        while (j < text.length && text[j] === text[i]) j++;
        runs.push([text[i], i, j - i]);
        i = j;
    }

    let best = 0;
    for (let r = 0; r < runs.length; r++) {
        const [ch, , len] = runs[r];
        const cap = total.get(ch);
        best = Math.max(best, Math.min(len + 1, cap));

        if (r + 2 < runs.length && runs[r + 1][2] === 1 && runs[r + 2][0] === ch) {
            const merged = len + runs[r + 2][2];
            best = Math.max(best, Math.min(merged + 1, cap));
        }
    }
    return best;
};
