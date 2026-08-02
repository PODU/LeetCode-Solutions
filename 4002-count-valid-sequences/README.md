# 4002. Count Valid Sequences

**Difficulty:** Medium
**Topics:** Math, Combinatorics
**Link:** https://leetcode.com/problems/count-valid-sequences/

## Problem

Compositions C(n-1, k-1) minus all-odd ones: parts 2y+1 need n-k even, giving C((n-k)/2 + k - 1, k - 1). Factorial tables hoisted to module scope. O(n) init, O(1) per call.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
