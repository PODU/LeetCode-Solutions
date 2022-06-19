/**
 * @param {number[][]} buildings
 * @return {number[][]}
 */
var getSkyline = function (buildings) {
  const events = [];
  for (const [left, right, height] of buildings) {
    events.push([left, -height]);
    events.push([right, height]);
  }
  events.sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));

  // local binary max-heap over a plain array
  const heap = [];
  const hpush = (val) => {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const hpop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      const n = heap.length;
      while (true) {
        const l = 2 * i + 1, r = 2 * i + 2;
        let lg = i;
        if (l < n && heap[l] > heap[lg]) lg = l;
        if (r < n && heap[r] > heap[lg]) lg = r;
        if (lg === i) break;
        [heap[lg], heap[i]] = [heap[i], heap[lg]];
        i = lg;
      }
    }
    return top;
  };

  const counts = new Map();
  counts.set(0, 1);
  hpush(0);

  const result = [];
  let prevMax = 0;

  for (const [x, h] of events) {
    if (h < 0) {
      const height = -h;
      counts.set(height, (counts.get(height) || 0) + 1);
      hpush(height);
    } else {
      counts.set(h, counts.get(h) - 1);
    }

    while (heap.length > 0 && counts.get(heap[0]) === 0) hpop();

    const curMax = heap.length > 0 ? heap[0] : 0;
    if (curMax !== prevMax) {
      result.push([x, curMax]);
      prevMax = curMax;
    }
  }

  return result;
};
