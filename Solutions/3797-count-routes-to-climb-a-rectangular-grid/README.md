# 3797. Count Routes to Climb a Rectangular Grid

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Matrix, Prefix Sum
**Link:** https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/

## Problem

Per row keep A[c] (arrived by up-move or start, may go lateral or up) and B[c] (just moved laterally, must go up unless the route ends here). Lateral: B[c] = sum A over |dc| <= d minus A[c]; up-move window w = floor(sqrt(d^2 - 1)). Prefix sums per row -> O(n*m).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
