/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function(s) {
    const stack = []; // entries: [prevString, repeatCount]
    let current = '';
    let count = 0;

    for (const ch of s) {
        if (ch >= '0' && ch <= '9') {
            count = count * 10 + (ch.charCodeAt(0) - 48);
        } else if (ch === '[') {
            stack.push([current, count]);
            current = '';
            count = 0;
        } else if (ch === ']') {
            const [prev, repeat] = stack.pop();
            current = prev + current.repeat(repeat);
        } else {
            current += ch;
        }
    }

    return current;
};
