/**
 * @param {string} s
 * @return {string[]}
 */
var removeInvalidParentheses = function(s) {
    let left = 0;
    let right = 0;
    for (const ch of s) {
        if (ch === '(') {
            left++;
        } else if (ch === ')') {
            if (left > 0) {
                left--;
            } else {
                right++;
            }
        }
    }

    const results = new Set();

    const isValid = (str) => {
        let bal = 0;
        for (const ch of str) {
            if (ch === '(') {
                bal++;
            } else if (ch === ')') {
                if (--bal < 0) return false;
            }
        }
        return bal === 0;
    };

    const dfs = (index, remLeft, remRight, built) => {
        if (index === s.length) {
            if (remLeft === 0 && remRight === 0 && isValid(built)) {
                results.add(built);
            }
            return;
        }
        const ch = s[index];
        if (ch === '(' && remLeft > 0) {
            dfs(index + 1, remLeft - 1, remRight, built);
        }
        if (ch === ')' && remRight > 0) {
            dfs(index + 1, remLeft, remRight - 1, built);
        }
        // option: keep the current character
        dfs(index + 1, remLeft, remRight, built + ch);
    };

    dfs(0, left, right, '');
    return Array.from(results);
};
