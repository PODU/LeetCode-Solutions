# 3987. Minimum Total Cost to Process All Elements

**Difficulty:** Medium
**Topics:** Array, Math, Greedy, Prefix Sum
**Link:** https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/

## Problem

Total ops needed C = max over prefixes of ceil(prefix/k) - 1 (buy just in time); cost = 1+2+...+C = C(C+1)/2 mod p. Prefix sums fit in doubles; guard the float division with integer correction. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
