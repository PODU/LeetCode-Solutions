# 3919. Minimum Cost to Move Between Indices

**Difficulty:** Medium
**Topics:** Array, Greedy, Prefix Sum
**Link:** https://leetcode.com/problems/minimum-cost-to-move-between-indices/

## Problem

Only adjacent steps matter (direct jumps telescope, all costs >= 0); boundary crossing costs 1 when the closest-neighbor edge points that way, else the gap. Prefix sums of forward/backward step costs. O(n + q).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
