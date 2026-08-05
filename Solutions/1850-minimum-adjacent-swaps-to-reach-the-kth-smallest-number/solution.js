/**
 * @param {string} num
 * @param {number} k
 * @return {number}
 */
var getMinSwaps = function(num, k) {
    const target = num.split('');
    const nextPerm = (a) => {
        let i = a.length - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;
        if (i >= 0) {
            let j = a.length - 1;
            while (a[j] <= a[i]) j--;
            [a[i], a[j]] = [a[j], a[i]];
        }
        // reverse suffix after i
        let l = i + 1, r = a.length - 1;
        while (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r--; }
    };
    for (let i = 0; i < k; i++) nextPerm(target);

    const orig = num.split('');
    const n = orig.length;
    let swaps = 0;
    for (let i = 0; i < n; i++) {
        if (orig[i] === target[i]) continue;
        let j = i + 1;
        while (orig[j] !== target[i]) j++;
        while (j > i) { [orig[j], orig[j - 1]] = [orig[j - 1], orig[j]]; j--; swaps++; }
    }
    return swaps;
};
