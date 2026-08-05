/**
 * @param {string} s
 * @return {string}
 */
var maskPII = function(s) {
    var at = s.indexOf('@');
    if (at !== -1) {
        var email = s.toLowerCase();
        var local = email.slice(0, email.indexOf('@'));
        var domain = email.slice(email.indexOf('@'));
        return local[0] + '*****' + local[local.length - 1] + domain;
    }

    var digits = '';
    for (var i = 0; i < s.length; i++) {
        var c = s[i];
        if (c >= '0' && c <= '9') digits += c;
    }

    var last4 = digits.slice(digits.length - 4);
    var localMask = '***-***-' + last4;
    var countryDigits = digits.length - 10;
    if (countryDigits === 0) return localMask;

    var country = '';
    for (var j = 0; j < countryDigits; j++) country += '*';
    return '+' + country + '-***-***-' + last4;
};
