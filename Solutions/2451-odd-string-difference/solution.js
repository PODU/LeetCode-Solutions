/**
 * @param {string[]} words
 * @return {string}
 */
var oddString = function(words) {
    const key = (w) => {
        const parts = [];
        for (let i = 1; i < w.length; i++) parts.push(w.charCodeAt(i) - w.charCodeAt(i - 1));
        return parts.join(',');
    };
    const map = new Map();
    for (const w of words) {
        const k = key(w);
        if (!map.has(k)) map.set(k, []);
        map.get(k).push(w);
    }
    for (const bucket of map.values()) if (bucket.length === 1) return bucket[0];
    return '';
};
