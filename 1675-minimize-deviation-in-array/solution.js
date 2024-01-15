/**
 * @param {number[]} nums
 * @return {number}
 */
// double every odd number so all values can only shrink (halving)
var minimumDeviation = function(nums) {
    const hp = [];
    const push = v => {
        hp.push(v);
        let i = hp.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hp[p] >= hp[i]) break;
            [hp[p], hp[i]] = [hp[i], hp[p]]; i = p;
        }
    };
    const pop = () => {
        const top = hp[0], last = hp.pop();
        if (hp.length) {
            hp[0] = last;
            let i = 0;
            while (2 * i + 1 < hp.length) {
                let c = 2 * i + 1;
                if (c + 1 < hp.length && hp[c + 1] > hp[c]) c++;
                if (hp[i] >= hp[c]) break;
                [hp[i], hp[c]] = [hp[c], hp[i]]; i = c;
            }
        }
        return top;
    };
    let min = Infinity;
    for (let x of nums) {
        if (x % 2 === 1) x *= 2;
        push(x);
        if (x < min) min = x;
    }
    let dev = Infinity;
    while (true) {
        const max = pop();
        dev = Math.min(dev, max - min);
        if (max % 2 === 1) break;
        const half = max / 2;
        if (half < min) min = half;
        push(half);
    }
    return dev;
};
