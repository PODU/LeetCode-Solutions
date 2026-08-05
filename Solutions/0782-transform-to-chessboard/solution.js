/**
 * @param {number[][]} board
 * @return {number}
 */
var movesToChessboard = function(board) {
  const n = board.length;

  // validity: any 2x2 sub-rectangle formed by corners must XOR to 0, which
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if ((board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j]) !== 0) {
        return -1;
      }
    }
  }

  let rowSum = 0; // 1s in column 0 across rows -> distribution of row types
  let colSum = 0; // 1s in row 0 across columns -> distribution of col types
  for (let i = 0; i < n; i++) {
    rowSum += board[i][0];
    colSum += board[0][i];
  }

  // balance check: counts of the two patterns must differ by at most 1
  if (rowSum < ((n / 2) | 0) || rowSum > ((n + 1) / 2 | 0)) return -1;
  if (colSum < ((n / 2) | 0) || colSum > ((n + 1) / 2 | 0)) return -1;

  // starting with 1 (i.e. cell should be 1 when index is even)
  let rowMisplaced = 0; // col 0 mismatches -> row swaps
  let colMisplaced = 0; // row 0 mismatches -> col swaps
  for (let i = 0; i < n; i++) {
    if (board[i][0] === (i & 1)) rowMisplaced++; // expected 1 at even index
    if (board[0][i] === (i & 1)) colMisplaced++;
  }

  let colSwaps, rowSwaps;
  if (n % 2 === 1) {
    // odd n: only the parity with an even count of misplaced cells is valid
    if (colMisplaced % 2 === 1) colMisplaced = n - colMisplaced;
    if (rowMisplaced % 2 === 1) rowMisplaced = n - rowMisplaced;
    colSwaps = colMisplaced / 2;
    rowSwaps = rowMisplaced / 2;
  } else {
    colSwaps = Math.min(colMisplaced, n - colMisplaced) / 2;
    rowSwaps = Math.min(rowMisplaced, n - rowMisplaced) / 2;
  }

  return rowSwaps + colSwaps;
};
