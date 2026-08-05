// window must NOT equal str2: if one currently equals str2, break it by bumping the RIGHTMOST free
// position in that window from 'a' to 'b' (a free 'a' inside an equal window means str2 is 'a' there,
// so 'b' differs and keeps earlier chars smallest). If a window equals str2 with no free position,
// it is impossible -> "". O(n*m)
/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var generateString = function (str1, str2) {
  const n = str1.length, m = str2.length, N = n + m - 1;
  const word = new Uint8Array(N).fill(97); // 'a'
  const forced = new Uint8Array(N); // 1 if fixed by a 'T'
  const s2 = new Uint8Array(m);
  for (let t = 0; t < m; t++) s2[t] = str2.charCodeAt(t);

  for (let i = 0; i < n; i++) {
    if (str1[i] === 'T') {
      for (let t = 0; t < m; t++) {
        const p = i + t;
        if (forced[p]) { if (word[p] !== s2[t]) return ""; }
        else { word[p] = s2[t]; forced[p] = 1; }
      }
    }
  }

  for (let i = 0; i < n; i++) {
    if (str1[i] !== 'F') continue;
    let eq = true;
    for (let t = 0; t < m; t++) { if (word[i + t] !== s2[t]) { eq = false; break; } }
    if (!eq) continue;
    // must break: rightmost free position in the window
    let p = -1;
    for (let t = m - 1; t >= 0; t--) { if (!forced[i + t]) { p = i + t; break; } }
    if (p === -1) return "";
    word[p] = 98; // 'b' (str2 is 'a' at this free spot, so 'b' differs)
  }

  let out = '';
  for (let i = 0; i < N; i++) out += String.fromCharCode(word[i]);
  return out;
};
