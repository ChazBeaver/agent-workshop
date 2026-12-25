# Agent Workshop · Long-term vision

**Build something useful in each course. Keep what works and reuse it in the next project.**

This is a reference for later. The [current workshop](README.md) is the starting
point. The maintainer wants to build and use each path personally, then refine
it from hands-on feedback before teaching it. Leave the course lineup, order,
difficulty and architecture open until that experience informs them.

## What success looks like

A learner can take a task from their own life, give agents clear roles and
limits, and check whether the result actually helps. Over time, those projects
can work together as a personal AI system. The software factory built around
`agentdots` and `appdots` is one example. Someone with a different workspace
should be able to apply the same ideas.

## Three examples worth remembering

**Personal email assistant**

Read messages through an email API, classify them and extract dates, requests
and deadlines. A meeting invitation can trigger an availability check and a
proposed calendar event. A request can become a Kanban task. Useful information
can become a note. Review the proposal, check for duplicates and apply the
owner’s approval rules before acting. Route notifications to desktop or mobile.
Use corrections to refine preferences.

**Independent research team**

Turn a question into separate assignments for primary sources, industry
perspectives and opposing evidence. A fact-checker verifies claims and citations.
A writer drafts the report. An independent reviewer identifies gaps. Send
specific gaps back for bounded follow-up, then save the verified findings or
flag unresolved questions. Examples include evaluating a technology, comparing
products, preparing for a certification and extracting lessons from a technical
video.

**Personal software factory**

Turn a request into a short engineering memo when useful, then create linked
work items. A planner and implementer prepare a change. Independent reviewers
check technical accuracy, requirements and quality against the same revision.
Revise with notes, stop on repeated failures, obtain human approval and verify
the outcome. Turn a recurring failure into a test or a reviewed improvement to
a skill, agent or tool.

## Other ideas from the discussion

| Area | Practical projects |
| --- | --- |
| Productivity | Calendar coordination, meeting transcripts and action items, task management, a daily briefing, a personal assistant connecting inbox and calendar |
| Research | News monitoring, product comparisons, career research, personalized study material, a searchable knowledge base |
| Engineering | Code and merge request reviews, Git automation, infrastructure investigation and controlled remediation, dotfiles maintenance |
| Personal life | Receipt and expense organization, travel planning, shopping alerts, document sorting, an adaptive learning coach |
| Business | Customer support, invoice processing, report generation, content creation, lead management |
| Home lab | Service health monitoring, backup verification, log analysis, service recovery, home automation |

## What could be shared

Rules, roles, skills, tools and memory form a common foundation. Possible
reusable pieces include a Python controller, SQLite run history, a Kanban
board, private notes, notifications, permissions and regression tests. Keep
project data and access separate. Let repeated use show which pieces are worth
sharing.

The eventual capstone is a working personal system. A learner can connect
projects they actually use, run bounded agent loops, verify outcomes and
propose improvements from feedback while retaining control of changes.

## When feedback arrives

One small example is enough. **What did you try? What happened? What would
have helped?** Keep raw messages, logs and personal observations private.
Bring a redacted example back to the workshop when it can improve a lesson.
