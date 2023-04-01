/**
 * @param {string} stamp
 * @param {string} target
 * @return {number[]}
 */
// work BACKWARD. Repeatedly find a window of target that matches the
var movesToStamp = function(stamp, target) {
    const m = stamp.length;
    const n = target.length;
    const t = target.split('');
    const result = [];
    let done = 0;

    const tryErase = (pos) => {
        let matchedNew = false;
        for (let i = 0; i < m; i++) {
            if (t[pos + i] === '?') continue;
            if (t[pos + i] !== stamp[i]) return false;
            matchedNew = true;
        }
        if (!matchedNew) return false; // window already fully erased
        for (let i = 0; i < m; i++) {
            if (t[pos + i] !== '?') {
                t[pos + i] = '?';
                done++;
            }
        }
        return true;
    };

    while (done < n) {
        let progressed = false;
        for (let pos = 0; pos + m <= n; pos++) {
            if (tryErase(pos)) {
                result.push(pos);
                progressed = true;
            }
        }
        if (!progressed) return [];
    }
    return result.reverse();
};
