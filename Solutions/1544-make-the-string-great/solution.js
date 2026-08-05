/**
 * @param {string} s
 * @return {string}
 */
var makeGood = function(s) {
    const st = [];
    for (const c of s) {
        if (st.length && Math.abs(st[st.length - 1].charCodeAt(0) - c.charCodeAt(0)) === 32) st.pop();
        else st.push(c);
    }
    return st.join('');
};
