export interface LineExplanation {
  plain: string;
  why: string;
  category: 'Setup' | 'Loop' | 'Condition' | 'Update' | 'Call' | 'Return' | 'Comment' | 'Structure';
}

/**
 * Produces a beginner-friendly, plain-English explanation for any line of
 * Python, TypeScript, Java, or C++ code in the curriculum.
 */
export function explainCodeLine(rawLine: string, lineNumber: number): LineExplanation {
  const line = rawLine.trim();

  if (!line || line === '}' || line === '};' || line === 'pass') {
    return {
      plain: 'Closes the current code block so execution continues after it.',
      why: 'Groups related instructions together cleanly.',
      category: 'Structure',
    };
  }

  // Standalone comments
  if (line.startsWith('#') || line.startsWith('//')) {
    const note = line.replace(/^(#|\/\/)\s*/, '');
    return {
      plain: `Author note: “${note}”.`,
      why: 'Comments are ignored by the computer — they exist purely to help humans read the logic.',
      category: 'Comment',
    };
  }

  // Strip trailing inline comments for pattern matching while preserving hint
  const inlineCommentMatch = line.match(/(?:#|\/\/)\s*(.+)$/);
  const inlineNote = inlineCommentMatch ? inlineCommentMatch[1].trim() : '';
  const code = line.replace(/(?:\s+(?:#|\/\/).*)$/, '').trim();

  // Imports
  if (/^(from|import)\s/.test(code)) {
    return {
      plain: `Loads a built-in helper tool: ${code}.`,
      why: 'Reuses fast, battle-tested data structures (like a queue or min-heap) instead of rebuilding them from scratch.',
      category: 'Setup',
    };
  }

  // Class / struct definitions
  if (/^(class|struct)\s+(\w+)/.test(code)) {
    const name = code.match(/^(?:class|struct)\s+(\w+)/)?.[1] ?? 'type';
    return {
      plain: `Defines a blueprint named “${name}” to bundle data and its operations together.`,
      why: 'Keeps related fields (like nodes, pointers, or maps) neatly organized inside one object.',
      category: 'Setup',
    };
  }

  // Function / method headers
  if (
    /^(def|function|static|void|int|bool|boolean|double|tuple|vector|optional|List|Map|Set|string|TreeNode|ListNode|AVLNode)\b.*\(/.test(code) &&
    !code.endsWith(';') &&
    !/^(if|while|for|return|else)\b/.test(code) &&
    !/=/.test(code.split('(')[0])
  ) {
    const nameMatch = code.match(/([A-Za-z_]\w*)\s*\(([^)]*)\)/);
    const fnName = nameMatch?.[1] ?? 'this function';
    const params = nameMatch?.[2]?.trim();
    return {
      plain: `Starts the “${fnName}” function${params ? ` taking input(s): ${params}` : ''}.`,
      why: inlineNote || 'Packages the algorithm into a reusable step-by-step recipe.',
      category: 'Setup',
    };
  }

  // Return statements
  if (/^return\b/.test(code)) {
    const val = code.replace(/^return\s*/, '').replace(/;$/, '');
    if (!val) {
      return {
        plain: 'Stops this function call and hands control back to the caller.',
        why: inlineNote || 'Base case exit — prevents extra or infinite work.',
        category: 'Return',
      };
    }
    if (val === '-1' || val === 'None' || val === 'null' || val === 'nullptr' || val === 'nullopt') {
      return {
        plain: `Returns “${val}” to clearly signal that no valid answer was found.`,
        why: inlineNote || 'Gives the caller an unambiguous “not found” or “impossible” result.',
        category: 'Return',
      };
    }
    if (val === 'True' || val === 'true' || val === 'False' || val === 'false') {
      return {
        plain: `Immediately returns ${val} because we already know the final yes/no answer.`,
        why: inlineNote || 'Exits early as soon as the condition is decided.',
        category: 'Return',
      };
    }
    if (val.includes('?') || val.includes(' if ')) {
      return {
        plain: `Chooses which final value to hand back: ${val}.`,
        why: inlineNote || 'Handles both the success case and the fallback/empty case cleanly.',
        category: 'Return',
      };
    }
    return {
      plain: `Sends the computed answer (${val}) back to whoever called this function.`,
      why: inlineNote || 'Completes the algorithm and delivers the final result.',
      category: 'Return',
    };
  }

  // Specific high-value DSA idioms (checked before generic if/while/assignment)
  if (/n\s*&\s*\(\s*n\s*-\s*1\s*\)|n\s*&=\s*\(\s*n\s*-\s*1\s*\)/.test(code)) {
    return {
      plain: 'Clears the rightmost “1” bit in n using Brian Kernighan’s bit trick.',
      why: 'Lets us count set bits in only k steps (one per 1-bit) instead of scanning all 32 bits.',
      category: 'Update',
    };
  }
  if (/i\s*\+=\s*i\s*&\s*-i/.test(code)) {
    return {
      plain: 'Jumps index i upward to the next Fenwick Tree parent range covering it.',
      why: 'i & -i isolates the lowest set bit so updates touch only O(log n) buckets.',
      category: 'Update',
    };
  }
  if (/i\s*-=\s*i\s*&\s*-i/.test(code)) {
    return {
      plain: 'Strips the lowest set bit from i to step backward to the next disjoint range.',
      why: 'Accumulates the entire prefix sum in just O(log n) additions.',
      category: 'Update',
    };
  }
  if (/low\s*\+\s*.*\(\s*high\s*-\s*low\s*\)\s*(\/\/|\/)\s*2/.test(code)) {
    return {
      plain: 'Finds the exact middle index between low and high safely.',
      why: 'Writing low + (high - low) / 2 avoids integer overflow on very large arrays.',
      category: 'Update',
    };
  }
  if (/pivot\s*=/.test(code)) {
    return {
      plain: 'Picks a reference value called the “pivot” to split the array around.',
      why: 'Everything ≤ pivot will move left; everything > pivot will sit to its right.',
      category: 'Setup',
    };
  }
  if (/prefix\[i\s*\+\s*1\]\s*=\s*prefix\[i\]\s*\+/.test(code)) {
    return {
      plain: 'Adds the current element to the running total so far and stores it at index i + 1.',
      why: 'Precomputing totals lets any later range sum answer in instant O(1) subtraction.',
      category: 'Update',
    };
  }
  if (/prefix\[right\s*\+\s*1\]\s*-\s*prefix\[left\]|p\[r\s*\+\s*1\]\s*-\s*p\[l\]/.test(code)) {
    return {
      plain: 'Subtracts the total before the range from the total at the end of the range.',
      why: 'Cancels out earlier elements and returns the exact subarray sum in 1 operation.',
      category: 'Return',
    };
  }
  if (/window_?[sS]um\s*\+=\s*nums\[right\]\s*-\s*nums\[right\s*-\s*k\]/.test(code)) {
    return {
      plain: 'Slides the window one step right: add the new entering number, subtract the old leaving number.',
      why: 'Avoids re-adding the entire window from scratch — turns O(n·k) into O(n).',
      category: 'Update',
    };
  }
  if (/dp\[a\]\s*=.*min/.test(code)) {
    return {
      plain: 'Checks if using this coin beats the fewest coins found so far for amount “a”.',
      why: 'Reuses the already-solved subproblem dp[a - c] instead of recalculating it.',
      category: 'Update',
    };
  }
  if (/move_to_end|splice\(/.test(code)) {
    return {
      plain: 'Moves this key to the “Most Recently Used” end of the list in O(1) time.',
      why: 'Keeps the oldest untouched item sitting at the front, ready for instant eviction.',
      category: 'Update',
    };
  }
  if (/popitem\(last=False\)|keys\(\)\.next\(\)/.test(code)) {
    return {
      plain: 'Removes the oldest, least-recently-used item because the cache is over capacity.',
      why: 'Keeps memory bounded at exactly the cache capacity limit.',
      category: 'Update',
    };
  }
  if (/lps\[j\s*-\s*1\]/.test(code)) {
    return {
      plain: 'Jumps the pattern pointer back to the longest already-matched prefix.',
      why: 'Crucial KMP trick: we NEVER move the text pointer backward, keeping time linear O(n + m).',
      category: 'Update',
    };
  }
  if (/heappop|poll\(/.test(code)) {
    return {
      plain: 'Pulls out the single smallest-cost (highest-priority) item from the heap.',
      why: 'Guarantees we always process the most promising node next in O(log V) time.',
      category: 'Update',
    };
  }
  if (/heappush|offer\(/.test(code)) {
    return {
      plain: 'Places this updated candidate back into the priority queue (min-heap).',
      why: 'The heap automatically floats the cheapest candidate to the top.',
      category: 'Update',
    };
  }
  if (/popleft|pollFirst|pop_front/.test(code)) {
    return {
      plain: 'Removes the item waiting longest at the front of the queue (FIFO).',
      why: 'Ensures fair first-in, first-out processing in O(1) time.',
      category: 'Update',
    };
  }
  if (/\.pop\(|\.pop_back\(/.test(code)) {
    return {
      plain: 'Removes the most recently added item from the top of the stack (LIFO).',
      why: inlineNote || 'Unwinds the last step or matches the newest pending item.',
      category: 'Update',
    };
  }
  if (/\.append\(|\.push\(|\.push_back\(|\.add\(|\.addLast\(/.test(code)) {
    return {
      plain: `Adds an item onto the collection: ${code.replace(/;$/, '')}.`,
      why: inlineNote || 'Stores this value or marks it for upcoming processing.',
      category: 'Update',
    };
  }
  if (/swap\(|,\s*[a-zA-Z_\[].*=/.test(code) && code.includes('[')) {
    return {
      plain: `Swaps or updates positions in place: ${code.replace(/;$/, '')}.`,
      why: inlineNote || 'Reorders elements directly inside the array without allocating extra memory.',
      category: 'Update',
    };
  }

  // Loops
  if (/^while\b/.test(code)) {
    const cond = code.replace(/^while\s+/, '').replace(/[:{]$/, '').replace(/^\(|\)$/g, '');
    return {
      plain: `Repeats the indented block as long as “${cond}” stays true.`,
      why: inlineNote || 'Drives the algorithm forward step by step until the stopping goal is reached.',
      category: 'Loop',
    };
  }
  if (/^for\b/.test(code)) {
    return {
      plain: `Loops through each item or index: ${code.replace(/[:{]$/, '')}.`,
      why: inlineNote || 'Ensures we inspect or update every element systematically.',
      category: 'Loop',
    };
  }

  // Branching conditions
  if (/^(if|elif|else if)\b/.test(code)) {
    const cond = code.replace(/^(if|elif|else if)\s+/, '').replace(/[:{]$/, '').replace(/^\(|\)$/g, '');
    return {
      plain: `Checks a decision rule: is “${cond}” true?`,
      why: inlineNote || 'Branches the flow diagram — takes this path only when the test succeeds.',
      category: 'Condition',
    };
  }
  if (/^else\b/.test(code)) {
    return {
      plain: 'Fallback path: runs only when the condition directly above was false.',
      why: inlineNote || 'Handles the opposite branch cleanly so no case is skipped.',
      category: 'Condition',
    };
  }
  if (/^break\b/.test(code)) {
    return {
      plain: 'Stops the loop immediately because the job is already done.',
      why: inlineNote || 'Saves unnecessary extra comparisons.',
      category: 'Condition',
    };
  }
  if (/^continue\b/.test(code)) {
    return {
      plain: 'Skips the rest of this loop turn and jumps straight to the next item.',
      why: inlineNote || 'Ignores stale or irrelevant entries cleanly.',
      category: 'Condition',
    };
  }

  // Generic recursive or helper calls
  if (/^[a-zA-Z_]\w*\(.*\);?$/.test(code)) {
    return {
      plain: `Runs the step “${code.replace(/;$/, '')}”.`,
      why: inlineNote || 'Delegates work to a focused helper or smaller recursive call.',
      category: 'Call',
    };
  }

  // Variable initialization / assignment
  if (/=/.test(code)) {
    const [lhsRaw, ...rhsParts] = code.split('=');
    const lhs = lhsRaw.replace(/^(let|const|var|int|long|double|boolean|bool|auto|size_t)\s+/, '').trim();
    const rhs = rhsParts.join('=').replace(/;$/, '').trim();
    return {
      plain: `Updates “${lhs}” to ${rhs}.`,
      why: inlineNote || 'Tracks the current state so the next step can read or compare against it.',
      category: 'Update',
    };
  }

  return {
    plain: inlineNote ? inlineNote : `Executes step on line ${lineNumber}: ${code}.`,
    why: 'Advances the algorithm one atomic instruction at a time.',
    category: 'Update',
  };
}
