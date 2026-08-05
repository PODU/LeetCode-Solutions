/**
 * @param {string} dominoes
 * @return {string}
 */
var pushDominoes = function(dominoes) {
    const n = dominoes.length;
    const force = new Array(n).fill(0);

    // left-to-right: rightward (positive) force
    let f = 0;
    for (let i = 0; i < n; i++) {
        const ch = dominoes[i];
        if (ch === 'R') f = n;
        else if (ch === 'L') f = 0;
        else if (f > 0) f--;
        force[i] += f;
    }

    // right-to-left: leftward (negative) force
    f = 0;
    for (let i = n - 1; i >= 0; i--) {
        const ch = dominoes[i];
        if (ch === 'L') f = n;
        else if (ch === 'R') f = 0;
        else if (f > 0) f--;
        force[i] -= f;
    }

    let result = '';
    for (let i = 0; i < n; i++) {
        if (force[i] > 0) result += 'R';
        else if (force[i] < 0) result += 'L';
        else result += '.';
    }
    return result;
};
