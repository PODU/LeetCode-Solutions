# 3733. Minimum Time to Complete All Deliveries

**Difficulty:** Medium
**Topics:** Math, Binary Search
**Link:** https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/

## Problem

Binary search on T with Hall's condition: d1 <= T - T/r1, d2 <= T - T/r2, d1+d2 <= T - T/lcm(r1,r2). O(log maxT).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
