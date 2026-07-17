# 3966. Count Good Integers in a Range

**Difficulty:** Hard
**Topics:** 
**Link:** https://leetcode.com/problems/count-good-integers-in-a-range/

## Problem

Digit DP: count(x) = good numbers <= x (adjacent digit diff <= k), states pos x lastDigit x started, tight handled on the fly. Answer count(r) - count(l-1). O(digits * 10 * 10).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
