/**
 * @param {string} s
 * @param {string[]} words
 * @return {number}
 */
var numMatchingSubseq = function(s, words) {
    const buckets = new Map();

    const addToBucket = (word, idx) => {
        const ch = word[idx];
        if (!buckets.has(ch)) buckets.set(ch, []);
        buckets.get(ch).push([word, idx]);
    };

    for (const word of words) {
        if (word.length === 0) continue; // empty string is a subsequence of anything
        addToBucket(word, 0);
    }

    // empty words all match up front
    let matches = 0;
    for (const word of words) {
        if (word.length === 0) matches++;
    }

    for (const c of s) {
        const waiting = buckets.get(c);
        if (!waiting || waiting.length === 0) continue;

        // for the same character in this iteration
        buckets.set(c, []);

        for (const entry of waiting) {
            const word = entry[0];
            const nextIdx = entry[1] + 1;
            if (nextIdx === word.length) {
                matches++;
            } else {
                addToBucket(word, nextIdx);
            }
        }
    }

    return matches;
};
