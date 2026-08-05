/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[][]}
 */
var kSmallestPairs = function(nums1, nums2, k) {
    const n1 = nums1.length, n2 = nums2.length;
    const result = [];
    if (n1 === 0 || n2 === 0 || k <= 0) return result;

    // each heap node: [sum, i, j]
    const heap = [];

    const swap = (x, y) => { const t = heap[x]; heap[x] = heap[y]; heap[y] = t; };

    const siftUp = (i) => {
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) break;
            swap(p, i);
            i = p;
        }
    };

    const siftDown = (i) => {
        const size = heap.length;
        while (true) {
            let smallest = i;
            const l = 2 * i + 1, r = 2 * i + 2;
            if (l < size && heap[l][0] < heap[smallest][0]) smallest = l;
            if (r < size && heap[r][0] < heap[smallest][0]) smallest = r;
            if (smallest === i) break;
            swap(smallest, i);
            i = smallest;
        }
    };

    const push = (node) => { heap.push(node); siftUp(heap.length - 1); };
    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) { heap[0] = last; siftDown(0); }
        return top;
    };

    const seed = Math.min(k, n1);
    for (let i = 0; i < seed; i++) {
        push([nums1[i] + nums2[0], i, 0]);
    }

    let count = Math.min(k, n1 * n2);
    while (count-- > 0 && heap.length > 0) {
        const [, i, j] = pop();
        result.push([nums1[i], nums2[j]]);
        if (j + 1 < n2) {
            push([nums1[i] + nums2[j + 1], i, j + 1]);
        }
    }

    return result;
};
