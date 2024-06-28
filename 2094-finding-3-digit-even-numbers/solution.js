/**
 * @param {number[]} digits
 * @return {number[]}
 */
// there are only 450 candidate 3-digit even numbers (100..998, step 2)
var findEvenNumbers = function(digits) {
    const cnt = new Array(10).fill(0);
    for (const d of digits) cnt[d]++;
    const res = [];
    for (let num = 100; num < 1000; num += 2) {
        const d0 = Math.floor(num / 100), d1 = Math.floor(num / 10) % 10, d2 = num % 10;
        const use = new Array(10).fill(0);
        use[d0]++; use[d1]++; use[d2]++;
        let ok = true;
        for (let d = 0; d < 10; d++) if (use[d] > cnt[d]) { ok = false; break; }
        if (ok) res.push(num);
    }
    return res;
};
