# Factory OS Control Panel — Quick Reference v1.0

This is the quick-use companion to the Factory OS Control System Specification v1.0.

## Recommended default
**Continue mode** — continue authorised work and routine reversible decisions; stop when user input, approval or a material blocker is required.

## Main commands
| Command | Action |
|---|---|
| `/menu` | Main control panel |
| `/status` | Verified status |
| `/continue` | Continue authorised work |
| `/next` | Next authorised task |
| `/plan` | Plan work |
| `/tasks` | Task list |
| `/progress` | Open Progress Tracker |
| `/roadmap` | Milestones |
| `/resume` | Restore checkpoint |
| `/checkpoint` | Save/verify checkpoint |
| `/review` | Review current work |
| `/approve` | Review a specific approval request |
| `/hold` | Pause |
| `/handover` | Prepare handover |

## Continue menu button

**Progress Tracker** — opens the active Factory OS project's evidence-backed progress view. It is available alongside Continue in the continuation menu and does not change the active task. Equivalent command: `/progress`.

## Working modes
1. Continue (recommended default)
2. Guided
3. Planning
4. Decision
5. Research
6. Review
7. Focused
8. Manual
9. Source Code Session (session-scoped)

## Source Code Session
Start: `/code-start`  
Inspect: `/code-inspect`  
Plan: `/code-plan`  
Review: `/code-review`  
Test: `/code-test`  
Checkpoint: `/code-checkpoint`  
Suspend: `/code-suspend`  
Restore: `/code-restore`  
End: `/code-end`

Coding sequence:
1. Inspect repository, branch, commit and working tree.
2. Establish a verified baseline; preserve user changes.
3. Choose Quick Fix, Feature Development, Refactoring, Component Replacement or Full Code Review.
4. Define files, scope, risks and acceptance criteria.
5. Obtain explicit implementation approval.
6. Make focused changes.
7. Review diffs and run only authorised tests/builds.
8. Record actual evidence and handover.

## Decision format
Every material decision should show:
- Decision and context.
- Practical options.
- Advantages, disadvantages, effort and risks.
- Assistant recommendation and rationale.
- Consequences of each option.
- User choice: recommended option, another option, compare further, defer, or propose alternative.

## Session Manager
Start → Set objective/mode → Work → Checkpoint → Switch/Suspend/Restore → End/Handover.

## Approval reminder
A button or mode selection does not grant blanket permission. Factory OS documentation GitHub permission does not authorise source-code implementation, builds, execution, downloads, installation, toolchain changes, destructive actions, paid services, protected-specification changes or release publication.

## Status meanings
Proposed · Approved · Planned · In Progress · Awaiting Input · Blocked · Implemented · Tested · Accepted · Suspended.

For the complete rules, see [Factory OS Control System Specification v1.0](Factory_OS_Control_System_Specification_v1.0.md).
