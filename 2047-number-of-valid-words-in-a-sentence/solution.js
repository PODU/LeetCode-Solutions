/**
 * @param {string} sentence
 * @return {number}
 */
var countValidWords = function(sentence) {
    const isValid = (t) => {
        if (t.length === 0) return false;
        let hyphen = 0, punct = 0;
        for (let i = 0; i < t.length; i++) {
            const c = t[i];
            if (c >= '0' && c <= '9') return false;
            if (c === '-') {
                if (++hyphen > 1) return false;
                const p = t[i - 1], nx = t[i + 1];
                if (i === 0 || i === t.length - 1) return false;
                if (!(p >= 'a' && p <= 'z') || !(nx >= 'a' && nx <= 'z')) return false;
            } else if (c === '!' || c === '.' || c === ',') {
                if (++punct > 1) return false;
                if (i !== t.length - 1) return false;
            }
        }
        return true;
    };
    let cnt = 0;
    for (const t of sentence.split(' ')) if (isValid(t)) cnt++;
    return cnt;
};
