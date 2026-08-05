/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
// breadth-first search from beginWord
var ladderLength = function(beginWord, endWord, wordList) {
    const words = new Set(wordList);
    if (!words.has(endWord)) return 0;

    const aCode = 97;
    let queue = [beginWord];
    words.delete(beginWord);
    let steps = 1;

    while (queue.length > 0) {
        const nextQueue = [];

        for (const word of queue) {
            if (word === endWord) return steps;

            const chars = word.split('');
            for (let pos = 0; pos < chars.length; pos++) {
                const original = chars[pos];
                for (let c = 0; c < 26; c++) {
                    const ch = String.fromCharCode(aCode + c);
                    if (ch === original) continue;
                    chars[pos] = ch;
                    const candidate = chars.join('');
                    if (words.has(candidate)) {
                        words.delete(candidate);
                        nextQueue.push(candidate);
                    }
                }
                chars[pos] = original;
            }
        }

        queue = nextQueue;
        steps++;
    }

    return 0;
};
