/**
 * @param {string} password
 * @return {boolean}
 */
var strongPasswordCheckerII = function(password) {
    if (password.length < 8) return false;
    const special = "!@#$%^&*()-+";
    let lower = false, upper = false, digit = false, spec = false;
    for (let i = 0; i < password.length; i++) {
        const ch = password[i];
        if (i > 0 && ch === password[i - 1]) return false;
        if (ch >= 'a' && ch <= 'z') lower = true;
        else if (ch >= 'A' && ch <= 'Z') upper = true;
        else if (ch >= '0' && ch <= '9') digit = true;
        else if (special.includes(ch)) spec = true;
    }
    return lower && upper && digit && spec;
};
