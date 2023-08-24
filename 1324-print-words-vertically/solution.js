/**
 * @param {string} s
 * @return {string[]}
 */
var printVertically = function(s) {
    const words = s.split(' ');
    const height = Math.max(...words.map(w => w.length));
    const out = [];
    for (let i = 0; i < height; i++) {
        let row = '';
        for (const w of words) {
            row += i < w.length ? w[i] : ' ';
        }
        out.push(row.replace(/ +$/, ''));
    }
    return out;
};
