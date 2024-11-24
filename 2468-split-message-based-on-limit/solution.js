/**
 * @param {string} message
 * @param {number} limit
 * @return {string[]}
 */
// enumerate the total part count b. With b parts, part a carries a suffix "<a/b>" of
var splitMessage = function(message, limit) {
    const n = message.length;
    const D = (x) => String(x).length;
    let prefix = 0; // sum of digits(a) for a = 1..b
    for (let b = 1; b <= n; b++) {
        prefix += D(b);
        const base = limit - 3 - D(b);
        if (base <= 0) continue;
        if (base - D(b) < 1) continue; // part b (max digits) can't hold a char
        const capTotal = b * base - prefix;
        if (capTotal < n) continue;
        // feasible: build the split
        const parts = [];
        let pos = 0;
        for (let a = 1; a <= b; a++) {
            const avail = base - D(a);
            const take = a < b ? avail : n - pos;
            parts.push(message.slice(pos, pos + take) + '<' + a + '/' + b + '>');
            pos += take;
        }
        return parts;
    }
    return [];
};
