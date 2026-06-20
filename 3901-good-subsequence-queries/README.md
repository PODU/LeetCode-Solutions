# 3901. Good Subsequence Queries

**Difficulty:** Hard
**Topics:** Array, Math, Segment Tree, Number Theory
**Link:** https://leetcode.com/problems/good-subsequence-queries/

## Problem

Only multiples of p qualify; subset gcds are exactly the multiples of g = gcd(S/p), so "exactly p" needs g == 1. If |S| < n take all of S; if |S| == n a proper subset works iff gcd-excluding-i == 1 for some i, and at most ~12 indices can be "pinned" (each b has <= 6 primes), so testing 13 candidates via segment-tree prefix/suffix gcd suffices. O((n + q log n)).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
