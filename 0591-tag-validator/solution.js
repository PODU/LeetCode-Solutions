/**
 * @param {string} code
 * @return {boolean}
 */
var isValid = function(code) {
    const n = code.length;
    if (n === 0 || code[0] !== '<') return false;

    const stack = [];
    let i = 0;

    while (i < n) {
        if (code[i] === '<') {
            // nothing may appear at top level except within the root tag
            if (stack.length === 0 && i !== 0) return false;

            if (code[i + 1] === '!') {
                if (stack.length === 0) return false;
                const start = i + 2;
                if (code.substr(start, 7) !== '[CDATA[') return false;
                const end = code.indexOf(']]>', start + 7);
                if (end === -1) return false;
                i = end + 3;
            } else if (code[i + 1] === '/') {
                const start = i + 2;
                const end = code.indexOf('>', start);
                if (end === -1) return false;
                const name = code.slice(start, end);
                if (!isValidName(name)) return false;
                if (stack.length === 0 || stack.pop() !== name) return false;
                i = end + 1;
                if (stack.length === 0 && i !== n) return false;
            } else {
                // opening tag
                const start = i + 1;
                const end = code.indexOf('>', start);
                if (end === -1) return false;
                const name = code.slice(start, end);
                if (!isValidName(name)) return false;
                stack.push(name);
                i = end + 1;
            }
        } else {
            if (stack.length === 0) return false;
            i++;
        }
    }

    return stack.length === 0;

    function isValidName(name) {
        if (name.length < 1 || name.length > 9) return false;
        for (let k = 0; k < name.length; k++) {
            const c = name.charCodeAt(k);
            if (c < 65 || c > 90) return false; // 'A'..'Z'
        }
        return true;
    }
};
