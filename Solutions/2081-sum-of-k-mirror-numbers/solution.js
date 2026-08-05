/**
 * @param {number} k
 * @param {number} n
 * @return {number}
 */
var kMirror = function(k, n) {
    const isPalBaseK = (num) => {
        const d = [];
        while (num > 0) { d.push(num % k); num = Math.floor(num / k); }
        let l = 0, r = d.length - 1;
        while (l < r) { if (d[l] !== d[r]) return false; l++; r--; }
        return true;
    };
    let sum = 0, count = 0;
    for (let len = 1; count < n; len++) {
        const half = Math.ceil(len / 2);
        const start = Math.pow(10, half - 1), end = Math.pow(10, half);
        for (let h = start; h < end && count < n; h++) {
            const hs = '' + h;
            const ps = len % 2 === 0
                ? hs + hs.split('').reverse().join('')
                : hs + hs.slice(0, -1).split('').reverse().join('');
            const val = Number(ps);
            if (isPalBaseK(val)) { sum += val; count++; }
        }
    }
    return sum;
};
