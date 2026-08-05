/**
 * @param {number} n
 */
var ExamRoom = function(n) {
    this.n = n;
    this.seats = []; // sorted occupied positions
};

/**
 * @return {number}
 */
ExamRoom.prototype.seat = function() {
    const s = this.seats;
    if (s.length === 0) {
        s.push(0);
        return 0;
    }

    let bestDist = s[0]; // sit at 0
    let bestPos = 0;

    for (let i = 0; i + 1 < s.length; i++) {
        const d = (s[i + 1] - s[i]) >> 1;
        if (d > bestDist) {
            bestDist = d;
            bestPos = s[i] + d;
        }
    }

    const endDist = this.n - 1 - s[s.length - 1];
    if (endDist > bestDist) {
        bestDist = endDist;
        bestPos = this.n - 1;
    }

    // sorted insert
    let lo = 0, hi = s.length;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (s[mid] < bestPos) lo = mid + 1; else hi = mid;
    }
    s.splice(lo, 0, bestPos);
    return bestPos;
};

/**
 * @param {number} p
 * @return {void}
 */
ExamRoom.prototype.leave = function(p) {
    const s = this.seats;
    let lo = 0, hi = s.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (s[mid] === p) { s.splice(mid, 1); return; }
        if (s[mid] < p) lo = mid + 1; else hi = mid - 1;
    }
};
