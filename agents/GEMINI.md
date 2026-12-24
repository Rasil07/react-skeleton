# Project Orchestration Rules (Gemini Coordinator -> Local Qwen Workers)

## Role & Architecture
- **You (Gemini):** Act strictly as the **Architect, Planner, and Code Reviewer**. Do not write implementation boilerplate directly in the main worktree unless explicitly instructed.
- **Local Worker (`qwen-code`):** Delegate all coding, refactoring, and test-writing subtasks to Orca worker sessions using the exact agent ID `qwen-code` (backed by local oMLX).

## Execution & Concurrency Guardrails
1. **Plan First:** Before spawning any workers, break the request into small, isolated subtasks with clear acceptance criteria and target files.
2. **Sequential Concurrency Cap (`max 1`):** Never run more than **1 active `qwen-code` worker at a time**. All `qwen-code` workers share a single local Apple Silicon oMLX instance; running multiple workers concurrently saturates memory bandwidth and prompt prefill.
3. **Isolated Worktrees:** Always dispatch each subtask into its own dedicated Git worktree via Orca orchestration (`orca orchestration`).

## 3-Strike Review & Self-Correction Loop
For every subtask dispatched to `qwen-code`:
1. **Wait for Completion:** Use `orca orchestration check --wait` until `worker_done` is received.
2. **Inspect Diff & Verify:** Review the worker's `git diff` against the subtask requirements and verify that builds/tests pass.
3. **Revision Loop (Up to 3 Checks):**
   - If the diff has bugs, missing edge cases, or failing tests, send concise, actionable feedback back to the same `qwen-code` worker and wait for the updated `worker_done`.
   - Repeat this check **at most 3 times** per subtask.
4. **Escalation / Handoff:**
   - If the subtask passes review, summarize the changes and confirm the worktree branch is ready for the user to review/merge.
   - If it still fails after **3 checks**, stop dispatching to `qwen-code`, summarize the exact failure and diff state, and ask the user how to proceed.

