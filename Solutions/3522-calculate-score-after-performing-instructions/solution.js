// straight simulation: follow the pointer, summing values on "add" and jumping on "jump", stopping when
// the index goes out of bounds or revisits an already-executed instruction (tracked with a visited set)
/**
 * @param {string[]} instructions
 * @param {number[]} values
 * @return {number}
 */
var calculateScore = function (instructions, values) {
  const n = instructions.length;
  const visited = new Uint8Array(n);
  let i = 0, score = 0;
  while (i >= 0 && i < n && !visited[i]) {
    visited[i] = 1;
    if (instructions[i] === 'add') { score += values[i]; i += 1; }
    else i += values[i];
  }
  return score;
};
