# 3995. Minimum Cost to Convert String III

**Difficulty:** Hard
**Topics:** String, Dynamic Programming
**Link:** https://leetcode.com/problems/minimum-cost-to-convert-string-iii/

## Problem

Positions used at most once => applied ranges disjoint and every rule matches the original source. dp[i+L] = min(dp[i] + cost + #stars) for rules whose replacement equals target and pattern matches source at i; dp[i+1] = dp[i] on equal chars. O(n * rules * L).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
