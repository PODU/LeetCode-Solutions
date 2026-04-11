# 3734. Lexicographically Smallest Palindromic Permutation Greater Than Target

**Difficulty:** Hard
**Topics:** Two Pointers, String, Enumeration
**Link:** https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/

## Problem

Palindrome p(w) = w + mid + rev(w) is monotone in its half w, so find the smallest half. Either w == A = target[0..H-1] (if A is a permutation of the half multiset and mid + rev(A) beats target's suffix), or the smallest permutation of the half multiset strictly greater than A (longest matchable prefix greedy, as in problem 3720). O(26n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
