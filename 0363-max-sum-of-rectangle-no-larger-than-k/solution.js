/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var maxSumSubmatrix = function(matrix, k) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  // iterate the smaller dimension in the outer loops. If there are more
  // columns than rows, treat rows as the "column" axis by transposing access
  const rowMajor = rows <= cols;
  const outer = rowMajor ? rows : cols; // smaller dimension
  const inner = rowMajor ? cols : rows; // larger dimension

  const get = (i, j) => (rowMajor ? matrix[i][j] : matrix[j][i]);

  // find leftmost index in sorted `arr` whose value >= target (lower bound)
  const lowerBound = (arr, target) => {
    let lo = 0;
    let hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  // insert value into sorted array keeping order
  const insertSorted = (arr, value) => {
    const pos = lowerBound(arr, value);
    arr.splice(pos, 0, value);
  };

  let best = -Infinity;

  for (let a = 0; a < outer; a++) {
    // compressed running sums across the inner axis for the fixed [a..b] band
    const bandSum = new Array(inner).fill(0);

    for (let b = a; b < outer; b++) {
      for (let idx = 0; idx < inner; idx++) {
        bandSum[idx] += get(b, idx);
      }

      // find max subarray sum <= k over bandSum using sorted prefix sums
      const prefixes = [0];
      let curr = 0;
      for (let idx = 0; idx < inner; idx++) {
        curr += bandSum[idx];
        // need smallest prefix P with curr - P <= k  =>  P >= curr - k
        const pos = lowerBound(prefixes, curr - k);
        if (pos < prefixes.length) {
          const candidate = curr - prefixes[pos];
          if (candidate > best) best = candidate;
        }
        insertSorted(prefixes, curr);
        if (best === k) return k; // cannot do better
      }
    }
  }

  return best;
};
