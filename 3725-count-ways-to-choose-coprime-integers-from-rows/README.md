# 3725. Count Ways to Choose Coprime Integers from Rows

**Difficulty:** Hard
**Topics:** Array, Math, Dynamic Programming, Matrix, Combinatorics, Number Theory
**Link:** https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/

## Problem

Mobius inversion: ans = sum_{d} mu(d) * prod_rows (#entries divisible by d). Values <= 150 so d <= 150; per-row value freq makes each count a harmonic-series sweep. O(150 * m * H) ~ 1e5.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
