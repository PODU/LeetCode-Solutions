/**
 * @param {number[][]} courses
 * @return {number}
 */
// greedy with a max-heap
var scheduleCourse = function (courses) {
  courses.sort(function (a, b) {
    return a[1] - b[1];
  });

  // binary max-heap of course durations
  var heap = [];

  var push = function (x) {
    heap.push(x);
    var i = heap.length - 1;
    while (i > 0) {
      var parent = (i - 1) >> 1;
      if (heap[parent] >= heap[i]) break;
      var tmp = heap[parent]; heap[parent] = heap[i]; heap[i] = tmp;
      i = parent;
    }
  };

  var pop = function () {
    var top = heap[0];
    var last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      var i = 0;
      var size = heap.length;
      while (true) {
        var l = 2 * i + 1, r = 2 * i + 2, largest = i;
        if (l < size && heap[l] > heap[largest]) largest = l;
        if (r < size && heap[r] > heap[largest]) largest = r;
        if (largest === i) break;
        var tmp = heap[largest]; heap[largest] = heap[i]; heap[i] = tmp;
        i = largest;
      }
    }
    return top;
  };

  var time = 0;
  for (var c = 0; c < courses.length; c++) {
    var duration = courses[c][0];
    var lastDay = courses[c][1];
    time += duration;
    push(duration);
    if (time > lastDay) {
      time -= pop();
    }
  }

  return heap.length;
};
