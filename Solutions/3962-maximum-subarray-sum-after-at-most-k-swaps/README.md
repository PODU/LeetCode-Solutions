# 3962. Maximum Subarray Sum After at Most K Swaps

**Difficulty:** Hard
**Topics:** 
**Link:** https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/

## Problem

A window [i..j] with s <= k swaps ends up with (window minus its s smallest) + (s largest outside). V(s) is concave (marginal b_s - a_s with b decreasing, a increasing), so track the optimal s incrementally while extending j, using value-indexed Fenwick trees (count + sum) for IN and OUT multisets; per-left OUT is a copied full-array Fenwick. O(n^2 log n) worst, ~O(n^2) amortized.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
