/**
 * @param {string} time
 * @return {number}
 */
// hours and minutes are independent. Count how many hour values 00..23 match the
var countTime = function(time) {
    const matches = (pattern, value) => {
        const s = String(value).padStart(pattern.length, '0');
        for (let i = 0; i < pattern.length; i++) {
            if (pattern[i] !== '?' && pattern[i] !== s[i]) return false;
        }
        return true;
    };
    let hours = 0, mins = 0;
    const hp = time.slice(0, 2), mp = time.slice(3);
    for (let h = 0; h < 24; h++) if (matches(hp, h)) hours++;
    for (let m = 0; m < 60; m++) if (matches(mp, m)) mins++;
    return hours * mins;
};
