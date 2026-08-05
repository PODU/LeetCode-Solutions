/**
 * @param {string[]} cpdomains
 * @return {string[]}
 */
// for each "count domain" entry, add the count to every suffix subdomain (e.g.
var subdomainVisits = function(cpdomains) {
    const counts = new Map();
    for (const cpdomain of cpdomains) {
        const spaceIdx = cpdomain.indexOf(' ');
        const count = parseInt(cpdomain.slice(0, spaceIdx), 10);
        const domain = cpdomain.slice(spaceIdx + 1);
        let idx = 0;
        // the full domain and every suffix starting after each '.'
        while (idx !== -1) {
            const sub = idx === 0 ? domain : domain.slice(idx + 1);
            counts.set(sub, (counts.get(sub) || 0) + count);
            idx = domain.indexOf('.', idx === 0 ? 0 : idx + 1);
        }
    }
    const result = [];
    for (const [sub, count] of counts) {
        result.push(count + ' ' + sub);
    }
    return result;
};
