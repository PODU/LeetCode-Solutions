# 3791. Number of Balanced Integers in a Range

**Difficulty:** Hard
**Topics:** Dynamic Programming
**Link:** https://leetcode.com/problems/number-of-balanced-integers-in-a-range/

## Problem

Per digit-length L, count L-digit numbers (<= bound when tight) whose odd-position digit sum equals even-position sum; digit DP over (pos, diff, tight) with parity fixed by index. f(high) - f(low-1). O(16^2*145*10).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
