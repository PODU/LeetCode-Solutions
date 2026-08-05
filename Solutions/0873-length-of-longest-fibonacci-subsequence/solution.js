/**
 * @param {number[]} arr
 * @return {number}
 */
var lenLongestFibSubseq = function(arr) {
    const n = arr.length;
    const index = new Map(arr.map((v, i) => [v, i]));
    const dp = new Map(); // key: i * n + j
    let best = 0;

    for (let j = 1; j < n; j++) {
        for (let k = j + 1; k < n; k++) {
            const prev = arr[k] - arr[j];
            if (prev >= arr[j]) continue; // need prev < arr[j] for increasing seq
            const i = index.get(prev);
            if (i === undefined) continue;
            const len = (dp.get(i * n + j) || 2) + 1;
            dp.set(j * n + k, len);
            if (len > best) best = len;
        }
    }
    return best >= 3 ? best : 0;
};
