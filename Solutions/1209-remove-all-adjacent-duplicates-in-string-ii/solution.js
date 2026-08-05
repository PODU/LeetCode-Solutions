/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeDuplicates = function(s, k) {
    const stack = []; // [char, count]
    for (const ch of s) {
        if (stack.length > 0 && stack[stack.length - 1][0] === ch) {
            if (++stack[stack.length - 1][1] === k) stack.pop();
        } else {
            stack.push([ch, 1]);
        }
    }
    return stack.map(([ch, count]) => ch.repeat(count)).join('');
};
