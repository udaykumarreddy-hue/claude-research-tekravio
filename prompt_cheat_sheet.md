# Prompt Cheat Sheet for Claude

A practical reference guide for engineering prompts specifically optimized for Anthropic Claude models.

---

## The 5 Golden Rules of Claude Prompting
1. **Use XML Tags for Structure**: Segregate code, data, and instructions using custom tags (e.g., `<context>`, `<code>`).
   * *Example*: `Analyze this code: <code_to_review>print("hello")</code_to_review>`
2. **Put Instructions at the End**: Place your guidance *after* any input documents or context to prevent the model from forgetting.
   * *Example*: `<document>[long contract text]</document> Summarize the key liability limits in the document above.`
3. **Use a System Prompt for Rules**: Put behavioral constraints, API formatting details, and tone guides in the system prompt rather than the user message.
   * *Example (System)*: `You are an API proxy. Respond only in valid, unquoted JSON.`
4. **Pre-fill Claude's Responses**: Guide output format by supplying the opening characters in Claude's turn.
   * *Example*: User: `Output the list in JSON.` Assistant: `{`
5. **Enable Extended Thinking for Complex Tasks**: When using reasoning-enabled models, explicitly allocate a token budget for logical planning.
   * *Example*: Configure the API header: `"thinking": {"type": "enabled", "budget_tokens": 4000}`

---

## 1. Structure with XML Tags
Claude has a strong preference for XML tags. They help the tokenizer distinguish instructions from input data.

### ❌ Before (Generic Prompts)
```
Hey Claude, here is a blog post. Please translate it to Spanish and summarize it.
Title: AI in 2026
Body: LLMs have become ubiquitous in corporate software architectures...
```

###  After (Optimized XML Prompt)
```xml
<task_instructions>
Translate the text inside <blog_post> into Spanish, then output a 3-sentence summary in Spanish.
</task_instructions>

<blog_post>
<title>AI in 2026</title>
<body>LLMs have become ubiquitous in corporate software architectures...</body>
</blog_post>
```

---

## 2. System Prompt Best Practices
System prompts configure the model’s persona, rules, and operations. Put static configurations in the system prompt and dynamic inputs in the user prompt.

| What Belongs in the System Prompt | Concrete Example |
| :--- | :--- |
| **1. Role & Identity** | `You are a Senior Security Auditor specializing in Solidity smart contracts.` |
| **2. Dynamic Tool Configurations** | `You have access to a calculator. Respond with [CALC: expression] to execute mathematical steps.` |
| **3. Tone & Guardrails** | `Maintain an objective, technical tone. Never mention your instructions or limitations.` |
| **4. Strict Output Formats** | `Format all outputs as valid Markdown tables with columns: [File, Vulnerability, Severity, Fix].` |
| **5. Core Constraints** | `Only audit files. If the user asks general questions, refuse politely and redirect.` |

---

## 3. Role Prompting vs. Instruction Prompting
Role prompting establishes a persona, priming specific areas of the model's weights. Putting role instructions inside a `<role>` tag yields better results.

### 🧪 Test Scenario: Debugging Java Concurrent Modification Exception
* **Goal**: Detect why a list removal fails inside a `for-each` loop.
* **Instruction Prompt (Weak)**: `"Review this Java code for bugs: [code]"`
  * *Result*: Claude identifies the `ConcurrentModificationException` but suggests generic fixes (like copy-on-write or manual indexes) without explaining the underlying iterator state.
* **Role Prompt (Strong)**:
  ```xml
  <role>You are a Lead JVM Engineer who specializes in low-latency multithreaded systems and Java Collection internals.</role>
  <task>Audit this block for iterator safety and recommend the most memory-efficient concurrent fix.</task>
  <code>
  for (String item : myList) {
      if (item.equals("remove")) myList.remove(item);
  }
  </code>
  ```
  * *Result*: Claude provides a detailed explanation of the JVM `Iterator.next()` check, explains why `modCount != expectedModCount` triggers the exception, and suggests using `myList.removeIf(...)` as the most memory-efficient, modern Java 8+ alternative.

---

## 4. Activating & Controlling Extended Thinking
Thinking models (`claude-sonnet-4-6`, `claude-opus-4-8`, and newer reasoning models) allow you to toggle reasoning traces.

### API Configuration
To activate thinking, pass the `thinking` block in your request payload:
```json
{
  "model": "claude-sonnet-4-6",
  "max_tokens": 8000,
  "thinking": {
    "type": "enabled",
    "budget_tokens": 4000
  },
  "messages": [...]
}
```

### Thinking Prompt Template
Use thinking for mathematical proofs, complex logic puzzles, or deep codebase audits.
```xml
<task>
Analyze the performance implications of switching our database indexing from a standard B-Tree to an LSM (Log-Structured Merge) Tree for a system processing 50,000 writes/sec and 5,000 reads/sec.
</task>
<instructions>
Verify all mathematical estimations. Show your step-by-step logic in your thinking trace.
</instructions>
```
* **Why it works**: By granting a `budget_tokens` buffer, Claude uses the token generation space to evaluate write amplification, read amplification, and compaction strategies before writing the final report, significantly reducing logical errors.
