/**
 * @param {string} s
 * @return {boolean}
 */
var halvesAreAlike = function(s) {
    const vowels = new Set('aeiouAEIOU');
    const half = s.length / 2;
    let a = 0, b = 0;
    for (let i = 0; i < half; i++) if (vowels.has(s[i])) a++;
    for (let i = half; i < s.length; i++) if (vowels.has(s[i])) b++;
    return a === b;
};
