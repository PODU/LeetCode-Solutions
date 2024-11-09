/**
 * @param {number[]} pref
 * @return {number[]}
 */
// since pref[i] = pref[i-1] ^ arr[i], we recover arr[i] = pref[i] ^ pref[i-1] (and
var findArray = function(pref) {
    const arr = [pref[0]];
    for (let i = 1; i < pref.length; i++) arr.push(pref[i] ^ pref[i - 1]);
    return arr;
};
