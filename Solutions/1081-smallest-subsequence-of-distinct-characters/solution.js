/**
 * @param {string} s
 * @return {string}
 */
var smallestSubsequence = function(s) {
    const lastIndex = new Array(26).fill(-1);
    for (let i = 0; i < s.length; i++) lastIndex[s.charCodeAt(i) - 97] = i;

    const onStack = new Array(26).fill(false);
    const stack = [];
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        if (onStack[c]) continue;
        while (stack.length > 0 &&
               stack[stack.length - 1] > c &&
               lastIndex[stack[stack.length - 1]] > i) {
            onStack[stack.pop()] = false;
        }
        stack.push(c);
        onStack[c] = true;
    }
    return stack.map(c => String.fromCharCode(97 + c)).join('');
};
