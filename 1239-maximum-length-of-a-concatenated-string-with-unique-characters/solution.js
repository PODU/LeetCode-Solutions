/**
 * @param {string[]} arr
 * @return {number}
 */
// convert each word to a bitmask (drop words with internal
var maxLength = function(arr) {
    const masks = [];
    for (const w of arr) {
        let m = 0, ok = true;
        for (const ch of w) {
            const bit = 1 << (ch.charCodeAt(0) - 97);
            if (m & bit) { ok = false; break; }
            m |= bit;
        }
        if (ok) masks.push([m, w.length]);
    }

    let best = 0;
    const dfs = (idx, used, len) => {
        best = Math.max(best, len);
        for (let i = idx; i < masks.length; i++) {
            const [m, l] = masks[i];
            if ((used & m) === 0) dfs(i + 1, used | m, len + l);
        }
    };
    dfs(0, 0, 0);
    return best;
};
