/**
 * @param {character[][]} seats
 * @return {number}
 */
var maxStudents = function(seats) {
    const m = seats.length;
    const n = seats[0].length;
    const full = 1 << n;

    const rowOk = seats.map(row => {
        let mask = 0;
        for (let c = 0; c < n; c++) {
            if (row[c] === '.') mask |= 1 << c;
        }
        return mask;
    });

    const popcount = (x) => {
        let count = 0;
        while (x) { x &= x - 1; count++; }
        return count;
    };

    let dp = new Array(full).fill(-1);
    dp[0] = 0;

    for (let r = 0; r < m; r++) {
        const next = new Array(full).fill(-1);
        for (let mask = 0; mask < full; mask++) {
            if ((mask & rowOk[r]) !== mask) continue; // only intact seats
            if (mask & (mask << 1)) continue; // no adjacent
            const students = popcount(mask);
            for (let prev = 0; prev < full; prev++) {
                if (dp[prev] < 0) continue;
                if (mask & (prev << 1) || mask & (prev >> 1)) continue; // diagonals
                next[mask] = Math.max(next[mask], dp[prev] + students);
            }
        }
        dp = next;
    }
    return Math.max(...dp);
};
