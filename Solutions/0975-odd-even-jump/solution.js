/**
 * @param {number[]} arr
 * @return {number}
 */
var oddEvenJumps = function(arr) {
    const n = arr.length;

    const nextIndex = (order) => {
        const next = new Int32Array(n).fill(-1);
        const stack = [];
        for (const i of order) {
            while (stack.length > 0 && stack[stack.length - 1] < i) {
                next[stack.pop()] = i;
            }
            stack.push(i);
        }
        return next;
    };

    const asc = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => arr[a] - arr[b] || a - b);
    const desc = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => arr[b] - arr[a] || a - b);

    const oddNext = nextIndex(asc); // smallest value >= arr[i], then ahead
    const evenNext = nextIndex(desc); // largest value <= arr[i], then ahead

    const oddReach = new Uint8Array(n);
    const evenReach = new Uint8Array(n);
    oddReach[n - 1] = 1;
    evenReach[n - 1] = 1;

    let count = 1;
    for (let i = n - 2; i >= 0; i--) {
        if (oddNext[i] !== -1) oddReach[i] = evenReach[oddNext[i]];
        if (evenNext[i] !== -1) evenReach[i] = oddReach[evenNext[i]];
        if (oddReach[i]) count++;
    }
    return count;
};
