/**
 * @param {number} n
 * @return {number}
 */
var totalNQueens = function(n) {
  const full = (1 << n) - 1;

  const place = (cols, d1, d2) => {
    if (cols === full) return 1;

    let count = 0;
    let avail = full & ~(cols | d1 | d2);

    while (avail !== 0) {
      const bit = avail & -avail; // lowest available position
      avail ^= bit;
      count += place(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1);
    }
    return count;
  };

  return place(0, 0, 0);
};
