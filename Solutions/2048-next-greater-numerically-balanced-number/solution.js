/**
 * @param {number} n
 * @return {number}
 */
var nextBeautifulNumber = function(n) {
    const balanced = (x) => {
        const cnt = new Array(10).fill(0);
        let t = x;
        while (t > 0) { cnt[t % 10]++; t = Math.floor(t / 10); }
        for (let d = 0; d < 10; d++) if (cnt[d] !== 0 && cnt[d] !== d) return false;
        return true;
    };
    let x = n + 1;
    while (!balanced(x)) x++;
    return x;
};
