# 3887. Incremental Even-Weighted Cycle Queries

**Difficulty:** Hard
**Topics:** Union-Find, Graph Theory
**Link:** https://leetcode.com/problems/incremental-even-weighted-cycle-queries/

## Problem

Parity DSU: adding (u, v, w) inside one component keeps every cycle even iff parity(u) ^ parity(v) == w; a cross-component edge is always added. Iterative find with two-pass path compression. O((n + e) alpha).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
