# Morning Brief

A curated, hands-free morning audio brief for commuters. Prototype built with React, TypeScript, Vite and MUI, deployed to GitHub Pages from `main`.

This repo is public. Never commit API keys, secrets or personal data.

## North star

Human first. The person gets a good start to their morning and never has to think about the technology that made it. Judge every feature by what it does for someone who is half awake, busy, and often unable to look at or touch the screen.

When rules conflict, apply them in this order:

1. Safety and attention (the listener may be driving, walking or on a train)
2. Accessibility
3. Trust and honesty
4. Clarity
5. Expression and delight

## Invisible technology

- Talk about the benefit, not the machinery. Say "Your brief is ready", never "model", "agent", "prompt", "pipeline" or "generating tokens".
- Ask for the outcome, not the configuration. Prefer a good default the person can change over a question they must answer.
- Invisible does not mean hidden. Always be open that the brief is assembled and voiced automatically, where each story came from, and what data is used.
- Do not use AI where a simple rule works better and more predictably (timing, ordering, topic filtering).

## Hands-free listening

- Once playback starts, nothing requires a look or a tap.
- Every core action (play, pause, skip, go back) works from lock screen, headset and car controls (Media Session API on the web).
- Never add a confirmation dialog, typing or dragging to the listening experience.
- Write for the ear: short sentences, one idea each, source named aloud, clear spoken transitions between topics.
- Offer a text version of anything spoken.

## Trust, control and failure (PAIR)

- **Set expectations.** Say plainly what the brief can and cannot do. Summaries can be wrong; make the original source one step away.
- **Explain for understanding, not completeness.** Show why a story is here in one line ("You ranked Science first"). Put longer explanations outside the listening flow.
- **Show confidence only when it changes a decision.** For developing or single-source stories, say so in words, not scores.
- **Make it safe to explore.** Let people hear a sample before asking for anything. Every choice is reversible, one at a time, without resetting everything.
- **Ask for data late and explain it.** Request a permission when it is needed, say what it is for, and keep working if it is refused.
- **Increase automation gradually.** Start from the person's explicit choices. Suggest changes learned from behavior and let them accept or decline; never silently reorder their priorities.
- **Acknowledge feedback** and say what will change.
- **Fail gracefully.** Plan loading, empty, offline, stale and error states for every screen. Fall back to the last good brief and say how old it is. Never fill a gap with invented content.

## Instructions for the agents behind the brief

Adapted from Trish Winter-Hunt's "Even without I, there's always U". When the interface disappears, the words and rules behind it become the design.

- Keep prompts and agent instructions in versioned, human-readable Markdown, reviewed like UI.
- State guardrails explicitly: which tools and data each step may use, what counts as harm, and when to stop and escalate.
- Attach intent to content as structured metadata (tone, urgency, source, freshness), not only a category.
- Test with some metadata missing and confirm the output still matches what the listener asked for.

## Visual design: Material 3 Expressive

- Use M3 color roles, type scale, shape and motion. Take values from `src/theme.ts`; no hex codes or one-off shadows in components. Add a token if one is missing.
- MUI ships Material 2 components. The M3 look comes from theme overrides, so check each new component against m3.material.io instead of trusting MUI defaults.
- **One primary action per screen.** Make it the largest and highest-contrast element, low on the screen within thumb reach.
- **Hierarchy through size, color, shape, space and emphasized type**, used together. Small elements look unimportant.
- **Contain related content** and give the most important group the most room.
- **Shape:** use contrast (round against square) to point at something. Keep decorative shapes off controls that must be recognized quickly.
- **Hero moments:** at most two in the product. Ours are pressing play on the morning's brief and, secondarily, finishing setup. Everything else stays calm.
- **Calm while listening.** Fewer controls, more space. Expression must not pull eyes to the screen.

### Motion

Use springs where possible. In CSS, use these M3 expressive curves and define them once in the theme:

| Use | Curve | Duration |
|---|---|---|
| Small movement (buttons, switches) | `cubic-bezier(0.42, 1.67, 0.21, 0.90)` | 350ms |
| Default movement (sheets, cards) | `cubic-bezier(0.38, 1.21, 0.22, 1.00)` | 500ms |
| Full-screen movement | `cubic-bezier(0.39, 1.29, 0.35, 0.98)` | 650ms |
| Small color or opacity change | `cubic-bezier(0.31, 0.94, 0.34, 1.00)` | 150ms |
| Default color or opacity change | `cubic-bezier(0.34, 0.80, 0.34, 1.00)` | 200ms |

Color and opacity never overshoot. Respect `prefers-reduced-motion`.

## Accessibility (required)

- Touch targets at least 48x48px; primary playback controls at least 64px.
- Text contrast at least 4.5:1 (3:1 for large text and meaningful icons).
- Everything works by keyboard and screen reader, with visible focus. Every drag has a non-drag alternative.
- Never rely on color, sound or motion alone.
- Layouts survive 200% text size and a 320px-wide screen.

## Words

Plain, warm and short. Sentence case. No exclamation marks, jargon or filler. Buttons say what they do.

## Before calling UI work done

Run `npm run build` and `npm run lint`, then check it at phone width in a browser: keyboard only, reduced motion, and the failure states. Say what you could not check.

## Design log

`design-log/` records how the design evolved, for a portfolio. See `design-log/README.md`.

- After a change that alters what people see or do, ask whether to log it as an iteration.
- Before replacing or discarding an approach, offer to capture it first.
- Record only what really happened. Leave the owner's reasons for them to write, and mark drafts as drafts.

## Sources

- Material 3: https://m3.material.io/
- People + AI Guidebook: https://pair.withgoogle.com/guidebook/
- Winter-Hunt, code:words: https://medium.com/words-in-tech/even-without-i-theres-always-u-4960fa8f5a6b
