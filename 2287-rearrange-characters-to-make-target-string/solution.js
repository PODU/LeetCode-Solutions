/**
 * @param {string} s
 * @param {string} target
 * @return {number}
 */
var rearrangeCharacters = function(s, target) {
    const cs = new Array(26).fill(0), ct = new Array(26).fill(0);
    for (const ch of s) cs[ch.charCodeAt(0) - 97]++;
    for (const ch of target) ct[ch.charCodeAt(0) - 97]++;
    let ans = Infinity;
    for (let i = 0; i < 26; i++) if (ct[i] > 0) ans = Math.min(ans, Math.floor(cs[i] / ct[i]));
    return ans === Infinity ? 0 : ans;
};
