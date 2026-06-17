# PRD: [feature/product name]

## 1. Problem & Context
What's broken or missing today, for whom, and why it matters now.
2-3 sentences. No solution talk yet.

## 2. Goals
- What success looks like, stated as outcomes not features
- Non-goals: explicitly what's out of scope (prevents scope creep mid-build)

## 3. Users & Use Cases
Who uses this and the core scenarios. Short user stories work well:
"As a [role], I want to [action], so that [outcome]."

## 4. Requirements
Broken into vertical slices, not horizontal layers — each slice should
be shippable end-to-end (DB + API + UI), not "all DB work" then "all API work."

### Slice 1: [name]
- Functional requirements (numbered, testable)
- Edge cases
- Acceptance criteria (how to know it's done)

### Slice 2: [name]
...

## 5. Technical Considerations
- Data model changes
- API contract changes
- Dependencies on other systems/slices
- Performance/security constraints worth flagging

## 6. Out of Scope
Explicit list. Prevents scope creep, for Claude and for humans.

## 7. Open Questions
Anything unresolved — don't let ambiguity hide inside a confident-sounding requirement.

