/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
// build the 2D XOR prefix so pre[i][j] is the XOR of the submatrix
var kthLargestValue = function(matrix, k) {
    const m = matrix.length, n = matrix[0].length;
    const prev = new Int32Array(n + 1);
    const cur = new Int32Array(n + 1);
    const heap = [];
    const up = (i) => {
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] <= heap[i]) break;
            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    };
    const down = () => {
        let i = 0;
        const len = heap.length;
        while (true) {
            let s = i, l = 2 * i + 1, r = l + 1;
            if (l < len && heap[l] < heap[s]) s = l;
            if (r < len && heap[r] < heap[s]) s = r;
            if (s === i) break;
            [heap[s], heap[i]] = [heap[i], heap[s]];
            i = s;
        }
    };

    for (let i = 1; i <= m; i++) {
        cur[0] = 0;
        for (let j = 1; j <= n; j++) {
            cur[j] = matrix[i - 1][j - 1] ^ prev[j] ^ cur[j - 1] ^ prev[j - 1];
            const val = cur[j];
            if (heap.length < k) { heap.push(val); up(heap.length - 1); }
            else if (val > heap[0]) { heap[0] = val; down(); }
        }
        prev.set(cur);
    }
    return heap[0];
};
