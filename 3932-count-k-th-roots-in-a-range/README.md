# 3932. Count K-th Roots in a Range

**Difficulty:** Medium
**Topics:** Math, Binary Search
**Link:** https://leetcode.com/problems/count-k-th-roots-in-a-range/

## Problem

f(N) = #perfect k-th powers in [0, N] = floor(N^(1/k)) + 1 (x >= 0); answer f(r) - f(l-1) with adjusted integer root. O(log).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
