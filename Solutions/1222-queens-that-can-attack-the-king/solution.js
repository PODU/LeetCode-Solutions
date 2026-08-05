/**
 * @param {number[][]} queens
 * @param {number[]} king
 * @return {number[][]}
 */
var queensAttacktheKing = function(queens, king) {
    const occupied = new Set(queens.map(([r, c]) => r * 8 + c));
    const out = [];

    for (const dr of [-1, 0, 1]) {
        for (const dc of [-1, 0, 1]) {
            if (dr === 0 && dc === 0) continue;
            let r = king[0] + dr, c = king[1] + dc;
            while (r >= 0 && r < 8 && c >= 0 && c < 8) {
                if (occupied.has(r * 8 + c)) {
                    out.push([r, c]);
                    break;
                }
                r += dr;
                c += dc;
            }
        }
    }
    return out;
};
