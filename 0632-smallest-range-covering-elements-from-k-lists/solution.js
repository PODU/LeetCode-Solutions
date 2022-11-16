/**
 * @param {number[][]} nums
 * @return {number[]}
 */
// smallest Range Covering Elements from K Lists Merge the k sorted lists using a min-heap
var smallestRange = function(nums) {
  const k = nums.length;
  const heap = []; // array of {val, listIdx, elemIdx}

  const swap = (i, j) => {
    const t = heap[i];
    heap[i] = heap[j];
    heap[j] = t;
  };

  const siftUp = (i) => {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent].val <= heap[i].val) break;
      swap(parent, i);
      i = parent;
    }
  };

  const siftDown = (i) => {
    const size = heap.length;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;
      if (left < size && heap[left].val < heap[smallest].val) smallest = left;
      if (right < size && heap[right].val < heap[smallest].val) smallest = right;
      if (smallest === i) break;
      swap(smallest, i);
      i = smallest;
    }
  };

  const push = (node) => {
    heap.push(node);
    siftUp(heap.length - 1);
  };

  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      siftDown(0);
    }
    return top;
  };

  let curMax = -Infinity;
  for (let i = 0; i < k; i++) {
    const val = nums[i][0];
    push({ val, listIdx: i, elemIdx: 0 });
    if (val > curMax) curMax = val;
  }

  let bestStart = -Infinity;
  let bestEnd = Infinity;

  while (true) {
    const min = pop();

    if (curMax - min.val < bestEnd - bestStart ||
        (curMax - min.val === bestEnd - bestStart && min.val < bestStart)) {
      bestStart = min.val;
      bestEnd = curMax;
    }

    const nextIdx = min.elemIdx + 1;
    if (nextIdx === nums[min.listIdx].length) break;

    const nextVal = nums[min.listIdx][nextIdx];
    push({ val: nextVal, listIdx: min.listIdx, elemIdx: nextIdx });
    if (nextVal > curMax) curMax = nextVal;
  }

  return [bestStart, bestEnd];
};
