/**
 * @param {string} expression
 * @return {string}
 */
var fractionAddition = function(expression) {
    const tokens = expression.match(/[+-]?\d+\/\d+/g);

    let num = 0;
    let den = 1;

    for (const token of tokens) {
        const slash = token.indexOf('/');
        const a = parseInt(token.slice(0, slash), 10);
        const b = parseInt(token.slice(slash + 1), 10);
        // num/den + a/b = (num*b + a*den) / (den*b)
        num = num * b + a * den;
        den = den * b;
    }

    if (num === 0) return '0/1';

    const g = gcd(Math.abs(num), Math.abs(den));
    num /= g;
    den /= g;

    if (den < 0) {
        num = -num;
        den = -den;
    }

    return num + '/' + den;

    function gcd(a, b) {
        while (b) {
            [a, b] = [b, a % b];
        }
        return a;
    }
};
