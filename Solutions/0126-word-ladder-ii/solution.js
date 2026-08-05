/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {string[][]}
 */
// level-by-level BFS from beginWord over the wordList Set
var findLadders = function(beginWord, endWord, wordList) {
    const words = new Set(wordList);
    const results = [];
    if (!words.has(endWord)) return results;

    // parents.get(word) = Set of words that reached `word` one step earlier
    const parents = new Map();
    let currentLevel = new Set([beginWord]);
    words.delete(beginWord);

    const aCode = 97;
    let found = false;

    while (currentLevel.size > 0 && !found) {
        const nextLevel = new Set();

        for (const word of currentLevel) {
            const chars = word.split('');
            for (let pos = 0; pos < chars.length; pos++) {
                const original = chars[pos];
                for (let c = 0; c < 26; c++) {
                    const ch = String.fromCharCode(aCode + c);
                    if (ch === original) continue;
                    chars[pos] = ch;
                    const candidate = chars.join('');
                    if (words.has(candidate)) {
                        if (!parents.has(candidate)) {
                            parents.set(candidate, new Set());
                            nextLevel.add(candidate);
                        }
                        parents.get(candidate).add(word);
                        if (candidate === endWord) found = true;
                    }
                }
                chars[pos] = original;
            }
        }

        for (const w of nextLevel) words.delete(w);
        currentLevel = nextLevel;
    }

    if (!found) return results;

    // backtrack from endWord up to beginWord via the parent map
    const path = [endWord];
    const backtrack = (word) => {
        if (word === beginWord) {
            results.push(path.slice().reverse());
            return;
        }
        const preds = parents.get(word);
        if (!preds) return;
        for (const p of preds) {
            path.push(p);
            backtrack(p);
            path.pop();
        }
    };

    backtrack(endWord);
    return results;
};
