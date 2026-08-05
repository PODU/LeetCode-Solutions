// after N = n-2 rounds the string has 2 digits: first = sum_j C(N,j)*s[j], second = sum_j C(N,j)*s[j+1]
/**
 * @param {string} s
 * @return {boolean}
 */
var hasSameDigits = function (s) {
  const n = s.length;
  const d = new Int8Array(n);
  for (let i = 0; i < n; i++) d[i] = s.charCodeAt(i) - 48;
  const N = n - 2;
  // C(a,b) mod 5 table for a,b in 0..4 (Pascal mod 5)
  const C5 = Array.from({ length: 5 }, () => new Array(5).fill(0));
  for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) {
    if (b === 0 || b === a) C5[a][b] = 1;
    else if (b > a) C5[a][b] = 0;
    else C5[a][b] = (C5[a - 1][b - 1] + C5[a - 1][b]) % 5;
  }
  const comb2 = (j) => ((j & N) === j) ? 1 : 0; // C(N,j) mod 2
  const comb5 = (j) => {
    let NN = N, jj = j, r = 1;
    while (NN > 0 || jj > 0) {
      const a = NN % 5, b = jj % 5;
      if (b > a) return 0;
      r = (r * C5[a][b]) % 5;
      NN = Math.floor(NN / 5); jj = Math.floor(jj / 5);
    }
    return r;
  };
  const crt = (c2, c5) => { for (let x = 0; x < 10; x++) if (x % 2 === c2 && x % 5 === c5) return x; return 0; };
  let sum = 0;
  for (let j = 0; j <= N; j++) {
    const c = crt(comb2(j), comb5(j));
    sum = (sum + c * (d[j] - d[j + 1])) % 10;
  }
  return ((sum % 10) + 10) % 10 === 0;
};
