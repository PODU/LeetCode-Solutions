// only cards containing x matter. Classify each into: A = "xy" (x at pos0, other letter y), keyed by y; B = "yx"
// (x at pos1), keyed by y; C = "xx". Compatible = strings differ in exactly one position, so A-A pairs need
// (A by letter, B by letter) bridged by the universal C nodes. Each block leaves uA/uB nodes internally unmatched
// (majority-letter surplus, else a parity leftover); C rescues those and, when plentiful, soaks whole internal
// pairs (2 C per pair, +1 match each), capped so total matched C <= a+b. So the minimum unmatched node count is
// U = max(n mod 2, (uA+uB) - z, z - (a+b)) and the answer is (n - U) / 2. O(n)
/**
 * @param {string[]} cards
 * @param {character} x
 * @return {number}
 */
var score = function (cards, x) {
  const A = new Array(10).fill(0), B = new Array(10).fill(0);
  let a = 0, b = 0, z = 0;
  for (const card of cards) {
    const h0 = card[0] === x, h1 = card[1] === x;
    if (h0 && h1) z++;
    else if (h0) { A[card.charCodeAt(1) - 97]++; a++; }
    else if (h1) { B[card.charCodeAt(0) - 97]++; b++; }
  }
  let mA = 0, mB = 0;
  for (let i = 0; i < 10; i++) { if (A[i] > mA) mA = A[i]; if (B[i] > mB) mB = B[i]; }
  const uA = Math.max(a & 1, 2 * mA - a); // A nodes left unmatched inside the A block
  const uB = Math.max(b & 1, 2 * mB - b);
  const n = a + b + z;
  const U = Math.max(n & 1, (uA + uB) - z, z - (a + b));
  return (n - U) / 2;
};
