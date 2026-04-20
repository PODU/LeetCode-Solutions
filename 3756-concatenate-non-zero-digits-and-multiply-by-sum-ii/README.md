# 3756. Concatenate Non-Zero Digits and Multiply by Sum II

**Difficulty:** Medium
**Topics:** Math, String, Prefix Sum
**Link:** https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/

## Problem

Compress the non-zero digits into array D with prefix concat-values mod p (V[i] = V[i-1]*10 + D[i]) and prefix digit sums. Per query map [l,r] to the compressed range [a,b]; x = V[b] - V[a-1]*10^(b-a+1); multiply by the digit sum. O((m + q) log-ish) via direct prefix arrays.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
