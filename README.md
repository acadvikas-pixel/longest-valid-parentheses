# Longest Valid Parentheses

**LeetCode #32** — Given a string containing just the characters `'('` and `')'`, return the length of the longest valid (well-formed) parentheses substring.

## Approach: Stack-Based — O(n) Time, O(n) Space

### Algorithm

1. Initialize a stack with `-1` (acts as a base index for length calculation).
2. Iterate through each character:
   - **`(`** → Push the current index onto the stack.
   - **`)`** → Pop from the stack.
     - If the stack is **empty**, push the current index (new base for future valid substrings).
     - If the stack is **not empty**, compute `i - stack[-1]` and update the maximum length.
3. Return the maximum length found.

### Why it works

The stack stores indices. By keeping a "base" index (the last unmatched `)` position), every time we find a matching pair, we can compute the valid substring length as `current_index - base_index`.

## Examples

| Input | Output | Explanation |
|-------|--------|-------------|
| `"(()"` | `2` | `"()"` |
| `")()())"` | `4` | `"()()"` |
| `""` | `0` | No valid substring |
| `"((())())"` | `8` | Entire string is valid |

## Complexity

| | Complexity |
|---|---|
| **Time** | O(n) — single pass |
| **Space** | O(n) — stack storage |

## Running Tests

```bash
python3 -m pytest test_longest_valid_parentheses.py -v
```

## Files

- `longest_valid_parentheses.py` — Solution implementation
- `test_longest_valid_parentheses.py` — 24 comprehensive test cases
