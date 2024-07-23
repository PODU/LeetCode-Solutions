/**
 * @param {string[]} words
 * @return {number[]}
 */
// each word has unique letters, so represent it by a 26-bit set mask. Two
var groupStrings = function(words) {
    const par = new Map(), size = new Map();
    const find = (x) => { while (par.get(x) !== x) { par.set(x, par.get(par.get(x))); x = par.get(x); } return x; };
    const union = (a, b) => {
        const ra = find(a), rb = find(b);
        if (ra !== rb) { par.set(ra, rb); size.set(rb, size.get(rb) + size.get(ra)); }
    };
    for (const w of words) {
        let m = 0;
        for (const c of w) m |= 1 << (c.charCodeAt(0) - 97);
        if (!par.has(m)) { par.set(m, m); size.set(m, 0); }
        size.set(m, size.get(m) + 1);
    }
    for (const m of par.keys()) {
        for (let i = 0; i < 26; i++) {
            const nb = m ^ (1 << i); // toggle: add if absent, remove if present
            if (par.has(nb)) union(m, nb);
        }
        for (let i = 0; i < 26; i++) {
            if (!(m & (1 << i))) continue;
            for (let j = 0; j < 26; j++) {
                if (m & (1 << j)) continue;
                const nb = (m ^ (1 << i)) | (1 << j); // replace i with j
                if (par.has(nb)) union(m, nb);
            }
        }
    }
    let comp = 0, maxSize = 0;
    for (const m of par.keys()) {
        if (find(m) === m) { comp++; if (size.get(m) > maxSize) maxSize = size.get(m); }
    }
    return [comp, maxSize];
};
