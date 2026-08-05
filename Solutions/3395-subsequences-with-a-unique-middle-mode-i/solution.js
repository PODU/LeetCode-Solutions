// left/right picks equal v. v is the unique mode of the 5 unless a tie/greater count exists:
// - a + b == 1  ->  v occurs twice and there are 3 non-v elements; valid iff those 3 are all
// - a + b == 0  ->  v occurs once among 5: never a unique mode
// so count, per middle, all (a+b>=2) picks plus the (a+b==1) picks whose 3 non-v elements are
/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequencesWithMiddleMode = function (nums) {
  const MOD = 1000000007n;
  const n = nums.length;
  const C2 = (x) => x * (x - 1) / 2; // exact for x < 2^26

  const leftCnt = new Map(), rightCnt = new Map();
  for (let i = 1; i < n; i++) rightCnt.set(nums[i], (rightCnt.get(nums[i]) || 0) + 1);
  // P1 = sum lc*rc, P2 = sum lc*rc^2, Q2 = sum rc*lc^2
  let S2L = 0, S2R = 0, P1 = 0, P2 = 0, Q2 = 0;
  for (const [, rc] of rightCnt) S2R += C2(rc);

  const adjust = (w, dLeft, dRight) => {
    // remove old contributions of value w, apply deltas, add new
    const lc0 = leftCnt.get(w) || 0, rc0 = rightCnt.get(w) || 0;
    S2L -= C2(lc0); S2R -= C2(rc0);
    P1 -= lc0 * rc0; P2 -= lc0 * rc0 * rc0; Q2 -= rc0 * lc0 * lc0;
    const lc = lc0 + dLeft, rc = rc0 + dRight;
    if (lc === 0) leftCnt.delete(w); else leftCnt.set(w, lc);
    if (rc === 0) rightCnt.delete(w); else rightCnt.set(w, rc);
    S2L += C2(lc); S2R += C2(rc);
    P1 += lc * rc; P2 += lc * rc * rc; Q2 += rc * lc * lc;
  };

  let total = 0n;
  for (let m = 0; m < n; m++) {
    if (m > 0) {
      adjust(nums[m - 1], 1, 0); // old middle moves into the left
      adjust(nums[m], 0, -1); // new middle leaves the right
    }
    const v = nums[m];
    const lcV = leftCnt.get(v) || 0, rcV = rightCnt.get(v) || 0;
    const leftV = lcV, leftO = m - lcV;
    const rightV = rcV, rightO = (n - 1 - m) - rcV;

    // v-excluded aggregates
    const S2Rx = S2R - C2(rcV), S2Lx = S2L - C2(lcV);
    const P1x = P1 - lcV * rcV;
    const P2x = P2 - lcV * rcV * rcV;
    const Q2x = Q2 - rcV * lcV * lcV;

    // choose 2 from a side with `a` copies of v: LA[a]=C(leftV,a)*C(leftO,2-a)
    const comb2 = (vN, oN) => { // returns [pick0v, pick1v, pick2v]
      return [C2(oN), vN * oN, C2(vN)];
    };
    const LA = comb2(leftV, leftO);
    const RB = comb2(rightV, rightO);

    // part 1: a + b >= 2
    let part1 = 0;
    for (let a = 0; a <= 2; a++) for (let b = 0; b <= 2; b++) if (a + b >= 2) part1 += LA[a] * RB[b];

    // part 2: a + b == 1 with the 3 non-v picks all distinct
    const distinct1 = leftO * C2(rightO) - leftO * S2Rx - (rightO * P1x - P2x);
    // a=0,b=1: rightV * [ C(leftO,2)*rightO - rightO*S2Lx - (leftO*P1x - Q2x) ]
    const distinct2 = C2(leftO) * rightO - rightO * S2Lx - (leftO * P1x - Q2x);
    const part2 = leftV * distinct1 + rightV * distinct2;

    total = (total + BigInt(part1) + BigInt(part2)) % MOD;
  }
  return Number((total % MOD + MOD) % MOD);
};
