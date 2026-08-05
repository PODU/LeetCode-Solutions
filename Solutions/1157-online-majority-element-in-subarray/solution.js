/**
 * @param {number[]} arr
 */
var MajorityChecker = function(arr) {
    this.arr = arr;
    this.positions = new Map();
    for (let i = 0; i < arr.length; i++) {
        if (!this.positions.has(arr[i])) this.positions.set(arr[i], []);
        this.positions.get(arr[i]).push(i);
    }
};

/**
 * @param {number} left
 * @param {number} right
 * @param {number} threshold
 * @return {number}
 */
MajorityChecker.prototype.query = function(left, right, threshold) {
    const lowerBound = (a, t) => {
        let lo = 0, hi = a.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (a[mid] < t) lo = mid + 1; else hi = mid;
        }
        return lo;
    };

    const span = right - left + 1;
    for (let attempt = 0; attempt < 30; attempt++) {
        const v = this.arr[left + Math.floor(Math.random() * span)];
        const pos = this.positions.get(v);
        const count = lowerBound(pos, right + 1) - lowerBound(pos, left);
        if (count >= threshold) return v;
    }
    return -1;
};
