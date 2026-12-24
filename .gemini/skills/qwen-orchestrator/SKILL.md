---
name: qwen-orchestrator
description: Orchestrates software development tasks by reading GEMINI.md and delegating implementation subtasks sequentially to local qwen-code workers in isolated Orca Git worktrees. Use whenever the user asks to build, implement, scaffold, refactor, or orchestrate a feature or project task.
---

# Qwen Worker Orchestration Workflow

When this skill is active, you MUST execute the user's request by following the orchestration rules defined in `./GEMINI.md`:

1. **Read Rules First:** Read `./agents/GEMINI.md` in the repository root before taking any action.
2. **Plan Subtasks:** Break the user's request into small, isolated subtasks with clear acceptance criteria.
3. **Delegate Sequentially (`max 1`):** Use Orca orchestration (`orca orchestration`) to dispatch each subtask to the `qwen-code` agent in its own isolated Git worktree. Never run more than 1 `qwen-code` worker concurrently.
4. **3-Strike Review Loop:** Wait for `worker_done` via `orca orchestration check --wait`, inspect the worker's `git diff` and test results, and send targeted revision feedback up to 3 times if issues remain.
5. **Report:** Summarize completed branches and any escalations once all subtasks finish.
