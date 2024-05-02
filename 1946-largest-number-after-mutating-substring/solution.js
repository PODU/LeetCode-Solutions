/**
 * @param {string} num
 * @param {number[]} change
 * @return {string}
 */
// greedy over one contiguous window. Scan left to right; begin
var maximumNumber = function(num, change) {
    const a = num.split('');
    let started = false;
    for (let i = 0; i < a.length; i++) {
        const digit = num.charCodeAt(i) - 48;
        const c = change[digit];
        if (c > digit) { a[i] = String(c); started = true; }
        else if (c === digit) { /* mutating leaves it unchanged; keep window open */ }
        else if (started) { break; }
    }
    return a.join('');
};
