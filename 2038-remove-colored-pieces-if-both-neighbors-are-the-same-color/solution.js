/**
 * @param {string} colors
 * @return {boolean}
 */
var winnerOfGame = function(colors) {
    let a = 0, b = 0, i = 0;
    const n = colors.length;
    while (i < n) {
        let j = i;
        while (j < n && colors[j] === colors[i]) j++;
        const len = j - i;
        if (colors[i] === 'A') a += Math.max(0, len - 2);
        else b += Math.max(0, len - 2);
        i = j;
    }
    return a > b;
};
