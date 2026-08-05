/**
 * @param {string} expression
 * @return {string[]}
 */
var braceExpansionII = function(expression) {
    let i = 0;

    // union := term (',' term)*
    const parseUnion = () => {
        const result = new Set(parseTerm());
        while (expression[i] === ',') {
            i++;
            for (const w of parseTerm()) result.add(w);
        }
        return result;
    };

    const parseTerm = () => {
        let words = [''];
        while (i < expression.length && expression[i] !== ',' && expression[i] !== '}') {
            let factor;
            if (expression[i] === '{') {
                i++; // consume '{'
                factor = [...parseUnion()];
                i++; // consume '}'
            } else {
                let run = '';
                while (i < expression.length && expression[i] >= 'a' && expression[i] <= 'z') {
                    run += expression[i++];
                }
                factor = [run];
            }
            const next = [];
            for (const w of words) {
                for (const f of factor) {
                    next.push(w + f);
                }
            }
            words = next;
        }
        return words;
    };

    return [...parseUnion()].sort();
};
