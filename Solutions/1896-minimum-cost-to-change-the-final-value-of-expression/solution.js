/**
 * @param {string} expression
 * @return {number}
 */
// recursive-descent parse (left-to-right, no operator precedence,
var minOperationsToFlip = function(expression) {
    let idx = 0;
    const s = expression;

    const combine = (L, op, R) => {
        const andC1 = L[1] + R[1];
        const andC0 = Math.min(L[0] + R[0], L[0] + R[1], L[1] + R[0]);
        const orC0 = L[0] + R[0];
        const orC1 = Math.min(L[1] + R[1], L[1] + R[0], L[0] + R[1]);
        if (op === '&') {
            return [Math.min(andC0, orC0 + 1), Math.min(andC1, orC1 + 1)];
        }
        return [Math.min(orC0, andC0 + 1), Math.min(orC1, andC1 + 1)];
    };

    const parseOperand = () => {
        if (s[idx] === '(') {
            idx++; // consume '('
            const p = parseExpr();
            idx++; // consume ')'
            return p;
        }
        const ch = s[idx++];
        return ch === '0' ? [0, 1] : [1, 0];
    };

    function parseExpr() {
        let cur = parseOperand();
        while (idx < s.length && (s[idx] === '&' || s[idx] === '|')) {
            const op = s[idx++];
            const rhs = parseOperand();
            cur = combine(cur, op, rhs);
        }
        return cur;
    }

    const [c0, c1] = parseExpr();
    // current value is whichever costs 0; return cost to flip to the other
    return c0 === 0 ? c1 : c0;
};
