/**
 * @param {string} s
 * @return {string}
 */
var sortVowels = function (s) {
  const isV = (c) => 'aeiouAEIOU'.includes(c);
  const vowels = [...s].filter(isV).sort((a, b) => a.charCodeAt(0) - b.charCodeAt(0));
  const res = [...s];
  let k = 0;
  for (let i = 0; i < res.length; i++) if (isV(res[i])) res[i] = vowels[k++];
  return res.join('');
};
