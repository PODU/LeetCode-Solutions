# 3942. Minimum Operations to Sort a Permutation

**Difficulty:** Medium
**Topics:** Array
**Link:** https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/

## Problem

Reachable configs are rotations of the array or of its reverse, so the array must match A[i]=(i+s)%n (asc) or A[i]=(s-i)%n (desc), else -1. Rotate: asc s->s+1, desc s->s-1. Reverse: asc s -> desc s-1, desc s -> asc s+1. Target asc s=0; try both interpretations, closed-form over reverse counts. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
