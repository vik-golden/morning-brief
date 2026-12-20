# 02. Accessible and expressive

Date: 2026-12-20
Commit: `80383c9`

> Drafted by Claude from our working session. Rewrite in your own words.

**Question:** How expressive can setup be while staying easy to use for someone half awake?

**Tried:**
- Wrote design principles first (`CLAUDE.md`), drawing on Material 3 Expressive and PAIR.
- Up and down arrows beside drag, and dragging from the whole topic name.
- Shapes that change on selection and press, spring motion, one hero moment on the last screen.

**Didn't work:**
- Arrows left too little room for topic names on a narrow phone with the topic icons, so the icons came out of the ranking rows.
- The default drag announcements read internal IDs to screen readers, so they were rewritten with topic names.

**Need to push on:** Expression of choice. The personalization pills yield direct action but look like every other onboarding flow. Push on creating distinction between each choice to encourage intentional choices from the user.

**Decided:** Say plainly that this is a prototype with no audio. Still open: testing on real phones, with a screen reader, with reduced motion and at 200% text, and with real commuters.

**How AI helped:** Claude drafted the principles from sources I chose, wrote the code and checked it in a browser. _Add which calls were yours._

![Topics](1-topics.png)
![Selecting topics](select-topics.gif)
![Ranking with arrows](rank-by-arrows.gif)
![Finishing setup](finish.gif)
