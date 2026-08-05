/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkIfCanBreak = function(s1, s2) {
    const a = [...s1].sort();
    const b = [...s2].sort();

    let aOk = true, bOk = true;
    for (let i = 0; i < a.length; i++) {
        if (a[i] < b[i]) aOk = false;
        if (b[i] < a[i]) bOk = false;
    }
    return aOk || bOk;
};
