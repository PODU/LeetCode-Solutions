/**
 * @param {string} s
 * @return {string}
 */
var originalDigits = function(s) {
    const cnt = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }
    const c = (ch) => cnt[ch.charCodeAt(0) - 97];

    const d = new Array(10).fill(0);
    // unique markers first
    d[0] = c('z');
    d[2] = c('w');
    d[4] = c('u');
    d[6] = c('x');
    d[8] = c('g');
    d[1] = c('o') - d[0] - d[2] - d[4];
    d[3] = c('h') - d[8];
    d[5] = c('f') - d[4];
    d[7] = c('s') - d[6];
    d[9] = c('i') - d[5] - d[6] - d[8];

    let res = '';
    for (let i = 0; i < 10; i++) {
        res += String(i).repeat(d[i]);
    }
    return res;
};
