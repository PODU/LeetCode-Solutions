/**
 * @param {number[]} nums
 * @return {number[]}
 */
// maintain a stack of the merged prefix. Push each number, then while the
var replaceNonCoprimes = function(nums) {
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    const st = [];
    for (let x of nums) {
        st.push(x);
        while (st.length > 1) {
            const a = st[st.length - 1], b = st[st.length - 2];
            const g = gcd(a, b);
            if (g === 1) break;
            st.pop(); st.pop();
            st.push((a / g) * b); // lcm(a,b)
        }
    }
    return st;
};
