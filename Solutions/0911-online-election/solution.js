/**
 * @param {number[]} persons
 * @param {number[]} times
 */
var TopVotedCandidate = function(persons, times) {
    this.times = times;
    this.leaders = new Array(persons.length);

    const counts = new Map();
    let leader = -1;
    for (let i = 0; i < persons.length; i++) {
        const c = (counts.get(persons[i]) || 0) + 1;
        counts.set(persons[i], c);
        if (leader === -1 || c >= counts.get(leader)) leader = persons[i];
        this.leaders[i] = leader;
    }
};

/**
 * @param {number} t
 * @return {number}
 */
TopVotedCandidate.prototype.q = function(t) {
    const times = this.times;
    let lo = 0, hi = times.length - 1;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (times[mid] <= t) lo = mid; else hi = mid - 1;
    }
    return this.leaders[lo];
};
