/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isRationalEqual = function(s, t) {
    const parse = (str) => {
        const m = str.match(/^(\d+)(?:\.(\d*)(?:\((\d+)\))?)?$/);
        const intPart = m[1];
        const nonRep = m[2] || '';
        const rep = m[3] || '';

        const a = nonRep.length;
        const r = rep.length;
        if (r === 0) {
            const num = BigInt(intPart + nonRep);
            const den = 10n ** BigInt(a);
            return [num, den];
        }
        const iar = BigInt(intPart + nonRep + rep);
        const ia = BigInt(intPart + nonRep);
        const num = iar - ia;
        const den = 10n ** BigInt(a + r) - 10n ** BigInt(a);
        return [num, den];
    };

    const [n1, d1] = parse(s);
    const [n2, d2] = parse(t);
    return n1 * d2 === n2 * d1;
};
