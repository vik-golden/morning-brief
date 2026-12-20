# 01. First onboarding

Date: 2026-12-19
Commit: `fc07dad`

> Drafted by Claude from the code and commit. Rewrite in your own words.

**Question:** Can someone set up a morning brief in three short steps?

**Tried:** Pick topics, drag to rank them, choose a listening length, then see how the time is split. Material 3 colors and shapes applied to MUI.

**Didn't work** (found when reviewed against the design principles written the next day):
- Topic chips (40px) and the drag handle were smaller than a 48px touch target.
- Ranking offered no visible alternative to dragging.
- Text meant to be grey showed as black.
- The last screen said a brief "will be ready every morning", but no audio exists.

**Need to push on:** _Push on ordering. Make it easy for the user to configure and customize their interests so they feel the ownership before experiencing output._

**Decided:** The three-step flow stayed. Led to iteration 02.

**How AI helped:** _drafted first iteration based on MUI for me to visually react and provide feedback. Faster to start with prompts and raw figma._

![Topics](1-topics.png)
![Ranking by drag](rank-by-drag.gif)
![Ready screen](4-ready.png)
