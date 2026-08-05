/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    const allow = new Map(); // old char -> set of chars it can become
    for (const [o, n] of mappings) {
        if (!allow.has(o)) allow.set(o, new Set());
        allow.get(o).add(n);
    }
    const canMatch = (subCh, sCh) => subCh === sCh || (allow.has(subCh) && allow.get(subCh).has(sCh));
    const L = sub.length;
    for (let i = 0; i + L <= s.length; i++) {
        let ok = true;
        for (let j = 0; j < L; j++) {
            if (!canMatch(sub[j], s[i + j])) { ok = false; break; }
        }
        if (ok) return true;
    }
    return false;
};
