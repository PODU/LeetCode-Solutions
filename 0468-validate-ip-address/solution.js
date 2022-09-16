/**
 * @param {string} queryIP
 * @return {string}
 */
var validIPAddress = function(queryIP) {
    const isIPv4 = (ip) => {
        const parts = ip.split('.');
        if (parts.length !== 4) return false;
        for (const part of parts) {
            if (part.length < 1 || part.length > 3) return false;
            for (let i = 0; i < part.length; i++) {
                const ch = part.charCodeAt(i);
                if (ch < 48 || ch > 57) return false;
            }
            if (part.length > 1 && part[0] === '0') return false;
            if (Number(part) > 255) return false;
        }
        return true;
    };

    const isIPv6 = (ip) => {
        const parts = ip.split(':');
        if (parts.length !== 8) return false;
        for (const part of parts) {
            if (part.length < 1 || part.length > 4) return false;
            for (let i = 0; i < part.length; i++) {
                const ch = part.charCodeAt(i);
                const isDigit = ch >= 48 && ch <= 57;
                const isLower = ch >= 97 && ch <= 102; // a-f
                const isUpper = ch >= 65 && ch <= 70; // A-F
                if (!isDigit && !isLower && !isUpper) return false;
            }
        }
        return true;
    };

    if (queryIP.indexOf('.') !== -1) {
        return isIPv4(queryIP) ? 'IPv4' : 'Neither';
    }
    if (queryIP.indexOf(':') !== -1) {
        return isIPv6(queryIP) ? 'IPv6' : 'Neither';
    }
    return 'Neither';
};
