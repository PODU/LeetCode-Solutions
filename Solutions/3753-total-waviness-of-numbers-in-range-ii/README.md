# 3753. Total Waviness of Numbers in Range II

**Difficulty:** Hard
**Topics:** Math, Dynamic Programming
**Link:** https://leetcode.com/problems/total-waviness-of-numbers-in-range-ii/

## Problem

Digit DP up to 1e15: memoized walk over (pos, prev, prevprev, tight, started) returning [how many numbers, waviness sum]; a peak/valley at pos-1 is decided when choosing the digit at pos. Answer f(B) - f(A-1). O(digits * 10 * 11 * 11 * 2 * 2 * 10).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
