/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function(s1, s2) {
    const n = s1.length, m = s2.length;
    if (n > m) return false;

    const A = 'a'.charCodeAt(0);
    const idx = (c) => c.charCodeAt(0) - A;

    const need = new Array(26).fill(0);
    const win = new Array(26).fill(0);

    for (let i = 0; i < n; i++) {
        need[idx(s1[i])]++;
        win[idx(s2[i])]++;
    }

    let matches = 0;
    for (let i = 0; i < 26; i++) {
        if (need[i] === win[i]) matches++;
    }

    for (let left = 0, right = n; matches !== 26; right++) {
        if (right >= m) return false;

        const add = idx(s2[right]);
        win[add]++;
        if (win[add] === need[add]) matches++;
        else if (win[add] === need[add] + 1) matches--;

        const rem = idx(s2[left]);
        left++;
        win[rem]--;
        if (win[rem] === need[rem]) matches++;
        else if (win[rem] === need[rem] - 1) matches--;
    }

    return true;
};
