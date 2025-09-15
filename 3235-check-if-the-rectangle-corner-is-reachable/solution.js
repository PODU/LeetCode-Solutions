// top edge) to the "bottom-right" walls (bottom edge or right edge). Union-Find the
// disks plus two virtual wall nodes: connect a disk to a wall if it touches the
// centre of the plane) yet leave the corner reachable, so a plain dist<=r1+r2 test
// via the lens centre and its two cusps (the circle-circle intersection points)
// reachable iff the two walls end up disconnected. O(k^2)
/**
 * @param {number} xCorner
 * @param {number} yCorner
 * @param {number[][]} circles
 * @return {boolean}
 */
var canReachCorner = function (xCorner, yCorner, circles) {
  const X = BigInt(xCorner), Y = BigInt(yCorner);
  const Xf = xCorner, Yf = yCorner;
  const k = circles.length;
  const A = k, B = k + 1; // virtual walls
  const par = new Array(k + 2);
  for (let i = 0; i < k + 2; i++) par[i] = i;
  const find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
  const uni = (a, b) => { par[find(a)] = find(b); };
  const clamp = (v, lo, hi) => v < lo ? lo : (v > hi ? hi : v);
  const sq = (v) => v * v;
  const EPS = 1e-6;
  const inR = (px, py) => px >= -EPS && px <= Xf + EPS && py >= -EPS && py <= Yf + EPS;
  // do disks c1, c2 share a point inside the closed rectangle?
  const overlapInRect = (c1, c2) => {
    const x1 = c1[0], y1 = c1[1], r1 = c1[2], x2 = c2[0], y2 = c2[1], r2 = c2[2];
    // would over-connect. Products reach ~1e18 (> 2^53) -> BigInt
    const X1 = BigInt(x1), Y1 = BigInt(y1), R1 = BigInt(r1), X2 = BigInt(x2), Y2 = BigInt(y2), R2 = BigInt(r2);
    const DX = X2 - X1, DY = Y2 - Y1;
    const D2 = DX * DX + DY * DY;
    const RS = R1 + R2, RD = R1 - R2;
    if (D2 > RS * RS) return false; // disjoint disks
    if (D2 <= RD * RD) { // one disk inside the other -> shared region = smaller disk
      const cx = r1 < r2 ? x1 : x2, cy = r1 < r2 ? y1 : y2, cr = r1 < r2 ? r1 : r2;
      const CX = BigInt(cx), CY = BigInt(cy), CR = BigInt(cr);
      const qx = cx < 0 ? 0n : (cx > Xf ? X : CX), qy = cy < 0 ? 0n : (cy > Yf ? Y : CY);
      return (CX - qx) * (CX - qx) + (CY - qy) * (CY - qy) <= CR * CR;
    }
    // proper crossing: locate the lens centre + its two cusps (circle-circle
    const dx = x2 - x1, dy = y2 - y1, d2 = dx * dx + dy * dy;
    const d = Math.sqrt(d2);
    const a = (d2 + r1 * r1 - r2 * r2) / (2 * d);    // signed dist c1 -> radical line
    let h2 = r1 * r1 - a * a; if (h2 < 0) h2 = 0;
    const h = Math.sqrt(h2);
    const ux = dx / d, uy = dy / d;
    const mx = x1 + a * ux, my = y1 + a * uy; // lens centre (in both disks)
    const ox = -uy * h, oy = ux * h; // perpendicular offset to the cusps
    return inR(mx, my) || inR(mx + ox, my + oy) || inR(mx - ox, my - oy);
  };
  for (let i = 0; i < k; i++) {
    const a = BigInt(circles[i][0]), b = BigInt(circles[i][1]), r = BigInt(circles[i][2]);
    const r2 = r * r;
    // touches left edge (x=0, y in [0,Y]) or top edge (y=Y, x in [0,X]) -> wall A
    const dLeft = sq(a) + sq(b - clamp(b, 0n, Y));
    const dTop = sq(b - Y) + sq(a - clamp(a, 0n, X));
    if (dLeft <= r2 || dTop <= r2) uni(i, A);
    // touches bottom edge (y=0) or right edge (x=X) -> wall B
    const dBottom = sq(b) + sq(a - clamp(a, 0n, X));
    const dRight = sq(a - X) + sq(b - clamp(b, 0n, Y));
    if (dBottom <= r2 || dRight <= r2) uni(i, B);
    for (let j = 0; j < i; j++) {
      if (overlapInRect(circles[i], circles[j])) uni(i, j);
    }
  }
  return find(A) !== find(B);
};
