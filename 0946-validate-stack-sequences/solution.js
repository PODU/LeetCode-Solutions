/**
 * @param {number[]} pushed
 * @param {number[]} popped
 * @return {boolean}
 */
var validateStackSequences = function(pushed, popped) {
    const stack = [];
    let p = 0;
    for (const v of pushed) {
        stack.push(v);
        while (stack.length > 0 && stack[stack.length - 1] === popped[p]) {
            stack.pop();
            p++;
        }
    }
    return stack.length === 0;
};
