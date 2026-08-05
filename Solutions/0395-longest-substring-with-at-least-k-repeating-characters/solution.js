/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
// divide and conquer: count character frequencies in the current window
var longestSubstring = function(s, k) {
  var helper = function(left, right) {
    if (right - left < k) return 0;

    var counts = new Array(26).fill(0);
    for (var i = left; i < right; i++) {
      counts[s.charCodeAt(i) - 97]++;
    }

    for (var j = left; j < right; j++) {
      if (counts[s.charCodeAt(j) - 97] < k) {
        // s[j] cannot appear in any valid substring; split here
        var mid = j + 1;
        while (mid < right && counts[s.charCodeAt(mid) - 97] < k) {
          mid++;
        }
        return Math.max(helper(left, j), helper(mid, right));
      }
    }

    // all present characters meet the threshold
    return right - left;
  };

  return helper(0, s.length);
};
