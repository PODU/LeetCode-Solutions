# 3938. Maximum Path Intersection Sum in a Grid

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming, Matrix, Prefix Sum
**Link:** https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/

## Problem

The shared cells form one horizontal or vertical segment (or one cell). Feasibility depends only on the segment endpoints: each player needs an entry/exit cell around the endpoint, all four distinct. Max-subarray scans per row/column with endpoint predicates plus a brute-force check for single cells. O(mn).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
