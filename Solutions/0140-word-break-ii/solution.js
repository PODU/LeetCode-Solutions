/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {string[]}
 */
// memoized recursion keyed by start index
var wordBreak = function(s, wordDict) {
    const words = new Set(wordDict);
    const memo = new Map();

    /**
     * @param {number} start
     * @return {string[]} all sentences segmenting s[start..]
     */
    const dfs = (start) => {
        if (start === s.length) return [''];
        if (memo.has(start)) return memo.get(start);

        const sentences = [];
        for (let end = start + 1; end <= s.length; end++) {
            const word = s.slice(start, end);
            if (!words.has(word)) continue;
            for (const rest of dfs(end)) {
                sentences.push(rest.length === 0 ? word : word + ' ' + rest);
            }
        }

        memo.set(start, sentences);
        return sentences;
    };

    return dfs(0);
};
