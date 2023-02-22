/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
var buddyStrings = function(s, goal) {
    if (s.length !== goal.length) return false;

    if (s === goal) {
        const seen = new Array(26).fill(false);
        for (let i = 0; i < s.length; i++) {
            const c = s.charCodeAt(i) - 97;
            if (seen[c]) return true;
            seen[c] = true;
        }
        return false;
    }

    let first = -1, second = -1;
    for (let i = 0; i < s.length; i++) {
        if (s[i] !== goal[i]) {
            if (first === -1) first = i;
            else if (second === -1) second = i;
            else return false; // more than two mismatches
        }
    }
    return second !== -1 &&
        s[first] === goal[second] &&
        s[second] === goal[first];
};
