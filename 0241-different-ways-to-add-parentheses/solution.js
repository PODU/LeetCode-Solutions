/**
 * @param {string} expression
 * @return {number[]}
 */
var diffWaysToCompute = function(expression) {
    const memo = new Map();

    const compute = (expr) => {
        if (memo.has(expr)) return memo.get(expr);

        const results = [];
        for (let i = 0; i < expr.length; i++) {
            const c = expr[i];
            if (c === '+' || c === '-' || c === '*') {
                const left = compute(expr.slice(0, i));
                const right = compute(expr.slice(i + 1));
                for (const a of left) {
                    for (const b of right) {
                        if (c === '+') results.push(a + b);
                        else if (c === '-') results.push(a - b);
                        else results.push(a * b);
                    }
                }
            }
        }

        // no operator found: the substring is a single number
        if (results.length === 0) results.push(Number(expr));

        memo.set(expr, results);
        return results;
    };

    return compute(expression);
};
