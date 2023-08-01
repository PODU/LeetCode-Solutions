/**
 * @param {string[]} products
 * @param {string} searchWord
 * @return {string[][]}
 */
// sort products; binary search the first candidate per prefix and
var suggestedProducts = function(products, searchWord) {
    products.sort();
    const out = [];
    let prefix = '';
    let lo = 0;

    for (const ch of searchWord) {
        prefix += ch;
        // first index >= prefix (search only forward from previous lo)
        let hi = products.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (products[mid] < prefix) lo = mid + 1; else hi = mid;
        }
        const bucket = [];
        for (let i = lo; i < Math.min(lo + 3, products.length); i++) {
            if (products[i].startsWith(prefix)) bucket.push(products[i]);
        }
        out.push(bucket);
    }
    return out;
};
