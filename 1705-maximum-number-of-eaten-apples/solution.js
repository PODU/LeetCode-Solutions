/**
 * @param {number[]} apples
 * @param {number[]} days
 * @return {number}
 */
var eatenApples = function(apples, days) {
    // min-heap of [rotDay, count]
    const hp = [];
    const push = item => {
        hp.push(item);
        let i = hp.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hp[p][0] <= hp[i][0]) break;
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
                if (c + 1 < hp.length && hp[c + 1][0] < hp[c][0]) c++;
                if (hp[i][0] <= hp[c][0]) break;
                [hp[i], hp[c]] = [hp[c], hp[i]]; i = c;
            }
        }
        return top;
    };
    const n = apples.length;
    let eaten = 0, day = 0;
    while (day < n || hp.length) {
        if (day < n && apples[day] > 0) push([day + days[day], apples[day]]);
        while (hp.length && hp[0][0] <= day) pop(); // discard rotten
        if (hp.length) {
            const top = hp[0];
            top[1]--;
            eaten++;
            if (top[1] === 0) pop();
        }
        day++;
    }
    return eaten;
};
