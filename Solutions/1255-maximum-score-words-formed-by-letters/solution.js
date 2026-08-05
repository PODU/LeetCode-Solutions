/**
 * @param {string[]} words
 * @param {character[]} letters
 * @param {number[]} score
 * @return {number}
 */
var maxScoreWords = function(words, letters, score) {
    const pool = new Array(26).fill(0);
    for (const ch of letters) pool[ch.charCodeAt(0) - 97]++;

    const wordCounts = words.map(w => {
        const counts = new Array(26).fill(0);
        let s = 0;
        for (const ch of w) {
            const i = ch.charCodeAt(0) - 97;
            counts[i]++;
            s += score[i];
        }
        return { counts, score: s };
    });

    let best = 0;
    const dfs = (idx, current) => {
        best = Math.max(best, current);
        for (let i = idx; i < wordCounts.length; i++) {
            const { counts, score: ws } = wordCounts[i];
            let fits = true;
            for (let c = 0; c < 26; c++) {
                if (counts[c] > pool[c]) { fits = false; break; }
            }
            if (!fits) continue;
            for (let c = 0; c < 26; c++) pool[c] -= counts[c];
            dfs(i + 1, current + ws);
            for (let c = 0; c < 26; c++) pool[c] += counts[c];
        }
    };
    dfs(0, 0);
    return best;
};
