/**
 * @param {string} password
 * @return {number}
 */
var strongPasswordChecker = function(password) {
    const n = password.length;

    // missing character types
    let hasLower = false, hasUpper = false, hasDigit = false;
    for (let i = 0; i < n; i++) {
        const ch = password[i];
        if (ch >= 'a' && ch <= 'z') hasLower = true;
        else if (ch >= 'A' && ch <= 'Z') hasUpper = true;
        else if (ch >= '0' && ch <= '9') hasDigit = true;
    }
    const missing = (hasLower ? 0 : 1) + (hasUpper ? 0 : 1) + (hasDigit ? 0 : 1);

    const runs = [];
    let i = 0;
    while (i < n) {
        let j = i;
        while (j < n && password[j] === password[i]) j++;
        const len = j - i;
        if (len >= 3) runs.push(len);
        i = j;
    }

    let totalReplacements = 0;
    for (const len of runs) totalReplacements += Math.floor(len / 3);

    if (n < 6) {
        return Math.max(6 - n, missing);
    }
    if (n <= 20) {
        return Math.max(missing, totalReplacements);
    }

    // n > 20: use deletions to reduce replacements
    let deletions = n - 20;
    let remaining = deletions;

    for (let k = 0; k < runs.length && remaining > 0; k++) {
        if (runs[k] >= 3 && runs[k] % 3 === 0) {
            const use = Math.min(remaining, 1);
            runs[k] -= use;
            remaining -= use;
            totalReplacements -= Math.floor(use / 1); // saves 1 replacement
        }
    }
    for (let k = 0; k < runs.length && remaining > 0; k++) {
        if (runs[k] >= 3 && runs[k] % 3 === 1) {
            const use = Math.min(remaining, 2);
            runs[k] -= use;
            remaining -= use;
            totalReplacements -= Math.floor(use / 2);
        }
    }
    for (let k = 0; k < runs.length && remaining > 0; k++) {
        if (runs[k] >= 3) {
            const save = Math.floor(runs[k] / 3);
            const use = Math.min(remaining, save * 3);
            runs[k] -= use;
            remaining -= use;
            totalReplacements -= Math.floor(use / 3);
        }
    }

    return deletions + Math.max(missing, totalReplacements);
};
