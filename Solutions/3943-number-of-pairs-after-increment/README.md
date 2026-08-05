# 3943. Number of Pairs After Increment

**Difficulty:** Hard
**Topics:** Array, Hash Table, Divide and Conquer, Counting
**Link:** https://leetcode.com/problems/number-of-pairs-after-increment/

## Problem

Sqrt decomposition on nums2 with a per-block open-addressing hash table (raw value -> count) plus a lazy add per block. Range add: full blocks bump lazy; edge blocks update raw values and their hash counts in place (tombstoned deletes, table rebuilt when crowded). Count query: per block, per distinct nums1 value (<=5), one O(1) probe for tot - v - lazy. O(q1 * B + q2 * (n/B) * 5) with B = 256.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
