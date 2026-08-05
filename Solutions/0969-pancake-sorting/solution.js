/**
 * @param {number[]} arr
 * @return {number[]}
 */
var pancakeSort = function(arr) {
    const flips = [];
    const flip = (k) => {
        for (let i = 0, j = k - 1; i < j; i++, j--) {
            const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
    };

    for (let size = arr.length; size > 1; size--) {
        let maxIdx = 0;
        for (let i = 1; i < size; i++) {
            if (arr[i] > arr[maxIdx]) maxIdx = i;
        }
        if (maxIdx === size - 1) continue; // already in place
        if (maxIdx > 0) {
            flip(maxIdx + 1);
            flips.push(maxIdx + 1);
        }
        flip(size);
        flips.push(size);
    }
    return flips;
};
