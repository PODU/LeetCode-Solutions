/**
 * @param {string} s
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var maximumGain = function(s, x, y) {
    // ensure the first pass removes the higher-valued pair "ab" (score hi)
    let first = 'a', second = 'b', hi = x, lo = y;
    if (y > x) { first = 'b'; second = 'a'; hi = y; lo = x; }

    let score = 0;
    const pass = (str, a, b, gain) => {
        const stack = [];
        for (const ch of str) {
            if (stack.length && stack[stack.length - 1] === a && ch === b) {
                stack.pop();
                score += gain;
            } else {
                stack.push(ch);
            }
        }
        return stack.join('');
    };

    const leftover = pass(s, first, second, hi);
    pass(leftover, second, first, lo);
    return score;
};
