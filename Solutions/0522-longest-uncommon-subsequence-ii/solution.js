/**
 * @param {string[]} strs
 * @return {number}
 */
var findLUSlength = function(strs) {
    const isSubsequence = function(a, b) {
        if (a.length > b.length) return false;
        let i = 0;
        for (let j = 0; j < b.length && i < a.length; j++) {
            if (a[i] === b[j]) i++;
        }
        return i === a.length;
    };

    let answer = -1;
    for (let i = 0; i < strs.length; i++) {
        let uncommon = true;
        for (let j = 0; j < strs.length; j++) {
            if (i !== j && isSubsequence(strs[i], strs[j])) {
                uncommon = false;
                break;
            }
        }
        if (uncommon && strs[i].length > answer) {
            answer = strs[i].length;
        }
    }
    return answer;
};
