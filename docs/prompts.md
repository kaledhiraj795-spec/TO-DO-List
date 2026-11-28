# Effective AI Prompts

## 1. Debugging Prompt

**Purpose:** Diagnose an error accurately and produce a reliable fix.

**Copy-paste-ready prompt:**

```text
Debug this code and error. First, reproduce the failure from the supplied project context or explain exactly what additional evidence is required. Trace the relevant execution path, identify the root cause, and distinguish it from symptoms. Suggest the smallest reliable fix, implement it if edits are available, and add or run focused verification. Do not change unrelated behavior. Return: root cause, evidence, exact fix, and verification results.

Code, error, relevant files:
[paste them here]
```

**Expected output:** A reproducible diagnosis, one focused fix, and test or command evidence.

## 2. Code Generation Prompt

**Purpose:** Generate maintainable TypeScript using clear modules and types.

**Copy-paste-ready prompt:**

```text
Generate clean, modular, maintainable TypeScript for this requirement. Separate business logic from input/output, use explicit types and interfaces, handle expected errors, avoid unnecessary dependencies, and follow the existing project conventions. Include focused tests and brief run instructions. Do not invent requirements or leave placeholders. First summarize the approach, then provide the files needed for a complete implementation.

Requirement:
[describe the feature]

Project context and conventions:
[paste relevant files or structure]
```

**Expected output:** Typed implementation files, tests, and concise usage instructions.

## 3. Test Generation Prompt

**Purpose:** Produce meaningful Jest tests covering success and edge cases.

**Copy-paste-ready prompt:**

```text
Generate meaningful Jest test cases for this TypeScript module. Cover successful behavior, invalid input, missing or unknown resources, persistence or external boundaries, and failure recovery. Make tests independent and repeatable, use temporary data instead of production files, and verify observable behavior rather than implementation details. Include setup and cleanup, then state any commands needed to run the suite.

Module and requirements:
[paste here]

Existing test conventions:
[paste here]
```

**Expected output:** A focused Jest suite with setup, assertions, cleanup, and edge-case coverage.

## 4. Code Review Prompt

**Purpose:** Find bugs and improvements across correctness, readability, performance, and security.

**Copy-paste-ready prompt:**

```text
Review this change as a senior TypeScript engineer. Check for functional bugs, type-safety issues, invalid or missing error handling, data-loss risks, test gaps, readability problems, performance concerns, secret exposure, and unsafe file or network operations. Use only evidence in the supplied diff and context. Prioritize findings by severity, explain the concrete impact, and include an exact location and a proposed fix. Do not report style opinions as defects.

Diff or files:
[paste here]

Requirements:
[paste here]
```

**Expected output:** Prioritized findings with file locations, impact, and practical fixes.

## 5. Bug Fixing Prompt

**Purpose:** Reproduce a bug and deliver a verified root-cause fix.

**Copy-paste-ready prompt:**

```text
Fix this bug end to end. First reproduce it with the smallest relevant command or test. Compare the failing and expected behavior, trace it to the root cause, and make the smallest maintainable code change. Add a regression test that would fail before the fix, run the focused test and complete relevant suite, and report exact command results. Do not hide or bypass the failure and do not modify unrelated features.

Bug description:
[describe it]

Evidence and project context:
[paste logs, files, or tests]
```

**Expected output:** Reproduction, root cause, regression test, implementation fix, and verified test/build results.
