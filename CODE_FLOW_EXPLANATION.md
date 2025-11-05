# 🔄 Code Flow - How Everything Connects

## Visual Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERFACE (Browser)                  │
│                                                              │
│  User types: "ATGCGTACGTAGCTAGCTAGCTGACT"                   │
│  Clicks: "Run DNA Analysis" button                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│         UserDashboard.jsx - handleAnalyze()                 │
│                                                              │
│  1. Gets the DNA sequence from text box                     │
│  2. Calls: runAllTests(sequence)                            │
│  3. Waits for results                                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              dnaTests.js - runAllTests()                    │
│                                                              │
│  function runAllTests(sequence) {                           │
│    // Step 1: Clean the sequence                            │
│    seq = sequence.toUpperCase().replace(/\s+/g, "")         │
│                                                              │
│    // Step 2: Create empty results object                   │
│    results = {}                                             │
│                                                              │
│    // Step 3: Loop through each pattern                     │
│    for each pattern in tests {                              │
│      // Create regex pattern                                │
│      regex = new RegExp(pattern.pattern)                    │
│                                                              │
│      // Search for matches                                  │
│      matches = []                                           │
│      while (found match) {                                  │
│        matches.push(match)                                  │
│      }                                                      │
│                                                              │
│      // Store results                                       │
│      results[pattern.name] = matches                        │
│    }                                                        │
│                                                              │
│    return results                                           │
│  }                                                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              Results Returned (Object)                      │
│                                                              │
│  {                                                          │
│    "Start Codon (ATG)": ["ATG@0"],                         │
│    "Stop Codon (TAG)": ["TAG@11", "TAG@15", ...],          │
│    "CpG Island": ["CG@3", "CG@23"],                        │
│    ...                                                      │
│  }                                                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│         UserDashboard.jsx - Process Results                 │
│                                                              │
│  // Count matches for each test                             │
│  summary = [                                                │
│    { name: "Start Codon", count: 1 },                      │
│    { name: "Stop Codon", count: 4 },                       │
│    { name: "CpG Island", count: 2 },                       │
│    ...                                                      │
│  ]                                                          │
│                                                              │
│  // Save to database                                        │
│  Save to Firebase Firestore                                 │
│                                                              │
│  // Display on screen                                       │
│  Show results in ResultsPanel component                     │
└─────────────────────────────────────────────────────────────┘
```

## Detailed Step-by-Step

### Step 1: User Input
**File:** `UserDashboard.jsx`
```javascript
// User types in textarea or uploads file
sequence = "ATGCGTACGTAGCTAGCTAGCTGACT"

// User clicks button
onClick={handleAnalyze}
```

### Step 2: Analysis Trigger
**File:** `UserDashboard.jsx` (line 71-76)
```javascript
const handleAnalyze = async () => {
  // Call the pattern matching function
  const analysis = runAllTests(sequence);
  // analysis = {
  //   "Start Codon (ATG)": ["ATG@0"],
  //   "Stop Codon (TAG)": ["TAG@11", "TAG@15", ...],
  //   ...
  // }
}
```

### Step 3: Pattern Matching (The Core Algorithm)
**File:** `dnaTests.js` (line 101-119)
```javascript
function runAllTests(sequence) {
  // 1. Clean the input
  seq = sequence.toUpperCase().replace(/\s+/g, "");
  // "atgcgtacgt..." → "ATGCGTACGT..."
  
  // 2. Initialize results
  results = {};
  
  // 3. Loop through each pattern
  for (pattern of tests) {
    // Example: pattern = { name: "Start Codon", pattern: /ATG/gi }
    
    // 4. Create regex from pattern
    regex = new RegExp(pattern.pattern.source, pattern.pattern.flags);
    
    // 5. Search for matches
    matches = [];
    while (match = regex.exec(seq)) {
      // Found "ATG" at position 0
      matches.push("ATG@0");
    }
    
    // 6. Store results
    results[pattern.name] = matches;
  }
  
  return results;
}
```

### Step 4: Count Matches
**File:** `UserDashboard.jsx` (line 77-80)
```javascript
// Convert matches to counts
summary = Object.keys(analysis).map((key) => ({
  name: key,                    // "Start Codon (ATG)"
  count: analysis[key].length   // 1 (number of matches)
}));

// Result:
// [
//   { name: "Start Codon (ATG)", count: 1 },
//   { name: "Stop Codon (TAG)", count: 4 },
//   ...
// ]
```

### Step 5: Display Results
**File:** `ResultsPanel.jsx`
```javascript
// Shows each test result in a card
<div>
  <div>Start Codon (ATG)</div>
  <div>1 matches found</div>
</div>
```

## Regular Expression Pattern Matching Explained

### What is a Regular Expression?
A **regular expression** (regex) is a pattern that describes a set of strings.

**Simple example:**
```javascript
pattern = /ATG/gi
// This means: Find "ATG" (case-insensitive, global search)

sequence = "ATGCGTACGTAGCTAGCTGACT"
// Matches: "ATG" at position 0 ✅
```

**Complex example:**
```javascript
pattern = /TATA[AT]A[AT]/gi
// This means:
// - TATA (exact)
// - [AT] = either A or T
// - A (exact)
// - [AT] = either A or T

// Matches: "TATAAA", "TATATA", "TATATA", etc.
```

### Pattern Syntax Used:

| Pattern | Meaning | Example |
|---------|---------|---------|
| `/ATG/` | Exact match | Finds "ATG" |
| `/[AT]/` | Either A or T | Finds "A" or "T" |
| `/A{5,}/` | 5 or more A's | Finds "AAAAA", "AAAAAA", etc. |
| `/(CA){3,}/` | CA repeated 3+ times | Finds "CACACA", "CACACACA", etc. |
| `/[ACGT]{6}/` | Any 6 DNA bases | Finds any 6-letter sequence |
| `/.{3}/` | Any 3 characters | Finds any 3 characters |

## The Algorithm: Pattern Matching Pseudocode

```
ALGORITHM: DNA Pattern Matching

INPUT: DNA sequence (string of A, T, G, C)
OUTPUT: List of matches for each pattern

BEGIN
  1. Clean sequence:
     - Convert to uppercase
     - Remove spaces and newlines
     
  2. Initialize results = {}
  
  3. FOR each pattern in test_patterns:
     a. Create regex from pattern
     b. Initialize matches = []
     
     c. WHILE more matches found in sequence:
        - Find next match
        - Record match text and position
        - Add to matches array
     
     d. Store matches: results[pattern_name] = matches
     
  4. RETURN results
END
```

## Example Run Through

**Input Sequence:** `ATGCGTACGTAGCTAGCTAGCTGACT`

**Pattern 1: Start Codon (ATG)**
```
Pattern: /ATG/gi
Search: ATGCGTACGTAGCTAGCTAGCTGACT
           ↑
        Found at position 0
Result: ["ATG@0"]
Count: 1
```

**Pattern 2: Stop Codon (TAG)**
```
Pattern: /TAG/gi
Search: ATGCGTACGTAGCTAGCTAGCTGACT
              ↑    ↑    ↑    ↑
        Found at positions 11, 15, 19, 23
Result: ["TAG@11", "TAG@15", "TAG@19", "TAG@23"]
Count: 4
```

**Pattern 3: CpG Island (CG)**
```
Pattern: /CG/gi
Search: ATGCGTACGTAGCTAGCTAGCTGACT
            ↑                  ↑
        Found at positions 3, 23
Result: ["CG@3", "CG@23"]
Count: 2
```

This continues for all 70+ patterns!

## Performance

- **Time Complexity:** O(n × m)
  - n = length of DNA sequence
  - m = number of patterns (70+)
  
- **For a 30-base sequence:**
  - 30 bases × 70 patterns = ~2,100 operations
  - **Completes in milliseconds!** ⚡

- **For a 1000-base sequence:**
  - 1000 bases × 70 patterns = ~70,000 operations
  - Still very fast!

## Summary

1. **User enters DNA** → Text input or file upload
2. **System cleans it** → Uppercase, remove spaces
3. **Pattern matching** → Search for 70+ patterns using regex
4. **Count matches** → Count how many times each pattern appears
5. **Display results** → Show in user-friendly format
6. **Save to database** → Store for later viewing

The algorithm is essentially: **"Find all occurrences of known DNA patterns in a sequence"**

