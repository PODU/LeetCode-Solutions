/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function(s, t) {
    if (s.length !== t.length) return false;

    const mapST = new Map();
    const mapTS = new Map();

    for (let i = 0; i < s.length; i++) {
        const a = s[i];
        const b = t[i];

        if (mapST.has(a)) {
            if (mapST.get(a) !== b) return false;
        } else {
            mapST.set(a, b);
        }

        if (mapTS.has(b)) {
            if (mapTS.get(b) !== a) return false;
        } else {
            mapTS.set(b, a);
        }
    }

    return true;
};
