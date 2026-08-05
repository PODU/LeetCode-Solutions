/**
 * @param {string} s
 * @param {string} part
 * @return {string}
 */
var removeOccurrences = function(s, part) {
    const p = part.length;
    const stack = [];
    for (const ch of s) {
        stack.push(ch);
        if (stack.length >= p) {
            let match = true;
            for (let k = 0; k < p; k++) {
                if (stack[stack.length - p + k] !== part[k]) { match = false; break; }
            }
            if (match) stack.length -= p;
        }
    }
    return stack.join('');
};
