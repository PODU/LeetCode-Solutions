/**
 * @param {string} order
 * @param {string} s
 * @return {string}
 */
var customSortString = function(order, s) {
    const count = new Map();
    for (const ch of s) {
        count.set(ch, (count.get(ch) || 0) + 1);
    }

    const result = [];

    for (const ch of order) {
        const c = count.get(ch);
        if (c) {
            for (let i = 0; i < c; i++) result.push(ch);
            count.delete(ch);
        }
    }

    // append remaining chars not present in `order`
    for (const [ch, c] of count) {
        for (let i = 0; i < c; i++) result.push(ch);
    }

    return result.join('');
};
