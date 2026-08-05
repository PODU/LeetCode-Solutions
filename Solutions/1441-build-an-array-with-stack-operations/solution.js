/**
 * @param {number[]} target
 * @param {number} n
 * @return {string[]}
 */
var buildArray = function(target, n) {
    const out = [];
    let idx = 0;
    for (let v = 1; v <= n && idx < target.length; v++) {
        out.push('Push');
        if (target[idx] === v) idx++;
        else out.push('Pop');
    }
    return out;
};
