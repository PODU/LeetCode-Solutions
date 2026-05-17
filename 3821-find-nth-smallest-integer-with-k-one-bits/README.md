# 3821. Find Nth Smallest Integer With K One Bits

**Difficulty:** Hard
**Topics:** Math, Bit Manipulation, Combinatorics
**Link:** https://leetcode.com/problems/find-nth-smallest-integer-with-k-one-bits/

## Problem

Combinatorial walk from the top bit: with C(bit, need) numbers having a 0 here, set the bit iff n exceeds that count. Binomials capped to avoid overflow; everything fits in doubles (< 2^53). O(60 * 50).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
