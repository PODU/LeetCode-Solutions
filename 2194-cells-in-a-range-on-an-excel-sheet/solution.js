/**
 * @param {string} s
 * @return {string[]}
 */
// parse c1,r1 and c2,r2 from "<col1><row1>:<col2><row2>". Emit cells
var cellsInRange = function(s) {
    const c1 = s.charCodeAt(0), r1 = +s[1];
    const c2 = s.charCodeAt(3), r2 = +s[4];
    const out = [];
    for (let c = c1; c <= c2; c++)
        for (let r = r1; r <= r2; r++)
            out.push(String.fromCharCode(c) + r);
    return out;
};
