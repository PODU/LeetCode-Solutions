/**
 * @param {string} address
 * @return {string}
 */
// split/join
var defangIPaddr = function(address) {
    return address.split('.').join('[.]');
};
