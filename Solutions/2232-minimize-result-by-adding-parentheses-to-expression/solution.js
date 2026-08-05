/**
 * @param {string} expression
 * @return {string}
 */
var minimizeResult = function(expression) {
    const [num1, num2] = expression.split('+');
    let best = Infinity, bestStr = '';
    for (let i = 0; i < num1.length; i++) {
        for (let j = 1; j <= num2.length; j++) {
            const a = num1.slice(0, i), b = num1.slice(i);
            const c = num2.slice(0, j), d = num2.slice(j);
            const av = a === '' ? 1 : Number(a);
            const dv = d === '' ? 1 : Number(d);
            const val = av * (Number(b) + Number(c)) * dv;
            if (val < best) {
                best = val;
                bestStr = `${a}(${b}+${c})${d}`;
            }
        }
    }
    return bestStr;
};
