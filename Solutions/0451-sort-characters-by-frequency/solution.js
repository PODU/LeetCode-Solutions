/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function(s) {
    const counts = new Map();
    for (const ch of s) {
        counts.set(ch, (counts.get(ch) || 0) + 1);
    }

    const buckets = Array.from({ length: s.length + 1 }, () => []);
    for (const [ch, freq] of counts) {
        buckets[freq].push(ch);
    }

    const parts = [];
    for (let freq = s.length; freq > 0; freq--) {
        for (const ch of buckets[freq]) {
            parts.push(ch.repeat(freq));
        }
    }

    return parts.join('');
};
