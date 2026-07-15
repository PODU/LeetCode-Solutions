# 3960. Frequency Balance Subarray

**Difficulty:** Medium
**Topics:** 
**Link:** https://leetcode.com/problems/frequency-balance-subarray/

## Problem

O(n^2): for each left end extend right, maintaining value counts, a freq-of-freq table, distinct count, current max freq, and lazily-advanced min freq. Valid iff one distinct value, or maxF == 2*minF with every distinct value at one of those two frequencies (both nonempty).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
