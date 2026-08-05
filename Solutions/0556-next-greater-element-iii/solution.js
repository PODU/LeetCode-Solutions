/**
 * @param {number} n
 * @return {number}
 */
var nextGreaterElement = function(n) {
    const d = String(n).split('');
    let i = d.length - 2;
    while (i >= 0 && d[i] >= d[i + 1]) i--;
    if (i < 0) return -1;

    let j = d.length - 1;
    while (d[j] <= d[i]) j--;
    [d[i], d[j]] = [d[j], d[i]];

    for (let lo = i + 1, hi = d.length - 1; lo < hi; lo++, hi--) {
        [d[lo], d[hi]] = [d[hi], d[lo]];
    }

    const result = Number(d.join(''));
    return result > 2 ** 31 - 1 ? -1 : result;
};
