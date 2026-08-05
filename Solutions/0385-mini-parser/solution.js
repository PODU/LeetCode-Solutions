/**
 * @return {boolean}
 * @return {integer}
 * @return {void}
 * @return {void}
 * @return {NestedInteger[]}
 */

/**
 * @param {string} s
 * @return {NestedInteger}
 */
var deserialize = function(s) {
    if (s.length === 0) return new NestedInteger();
    if (s[0] !== '[') return new NestedInteger(Number(s));

    var stack = [];
    var current = null;
    var numStr = '';

    var flushNumber = function() {
        if (numStr.length > 0) {
            current.add(new NestedInteger(Number(numStr)));
            numStr = '';
        }
    };

    for (var i = 0; i < s.length; i++) {
        var c = s[i];
        if (c === '[') {
            var ni = new NestedInteger();
            stack.push(ni);
            current = ni;
        } else if (c === ']') {
            flushNumber();
            var finished = stack.pop();
            if (stack.length > 0) {
                current = stack[stack.length - 1];
                current.add(finished);
            } else {
                current = finished;
            }
        } else if (c === ',') {
            flushNumber();
        } else {
            numStr += c; // digit or '-'
        }
    }

    return current;
};
