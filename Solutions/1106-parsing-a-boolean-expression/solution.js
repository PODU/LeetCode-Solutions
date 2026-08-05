/**
 * @param {string} expression
 * @return {boolean}
 */
// recursive descent with a shared index; short logic per operator
var parseBoolExpr = function(expression) {
    let i = 0;

    const parse = () => {
        const ch = expression[i++];
        if (ch === 't') return true;
        if (ch === 'f') return false;

        i++; // consume '('
        const values = [];
        while (expression[i] !== ')') {
            if (expression[i] === ',') {
                i++;
                continue;
            }
            values.push(parse());
        }
        i++; // consume ')'

        if (ch === '!') return !values[0];
        if (ch === '&') return values.every(Boolean);
        return values.some(Boolean); // '|'
    };

    return parse();
};
