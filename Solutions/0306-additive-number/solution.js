/**
 * @param {string} num
 * @return {boolean}
 */
var isAdditiveNumber = function(num) {
    var n = num.length;

    var add = function(a, b) {
        var i = a.length - 1;
        var j = b.length - 1;
        var carry = 0;
        var res = '';
        while (i >= 0 || j >= 0 || carry > 0) {
            var sum = carry;
            if (i >= 0) sum += a.charCodeAt(i--) - 48;
            if (j >= 0) sum += b.charCodeAt(j--) - 48;
            res = String(sum % 10) + res;
            carry = (sum / 10) | 0;
        }
        return res;
    };

    // first number: num[0..i), second: num[i..j)
    for (var i = 1; i < n; i++) {
        if (num[0] === '0' && i > 1) break; // leading zero in first number
        var first = num.slice(0, i);

        for (var j = i + 1; j < n; j++) {
            if (num[i] === '0' && j > i + 1) break; // leading zero in second number
            var second = num.slice(i, j);

            var a = first;
            var b = second;
            var k = j;
            var valid = true;
            while (k < n) {
                var sum = add(a, b);
                if (num.startsWith(sum, k)) {
                    k += sum.length;
                    a = b;
                    b = sum;
                } else {
                    valid = false;
                    break;
                }
            }
            if (valid && k === n) return true;
        }
    }

    return false;
};
