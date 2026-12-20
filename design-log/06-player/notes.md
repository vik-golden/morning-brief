# 06. Player

Date: 2026-12-20
Commit: 82a9a0b

> Drafted by Claude from our working session. Rewrite in your own words.

**Question:** What should the screen look like while someone listens, so it stays calm and the main control is obvious at a glance?

**Tried:** Added the player after setup. The ready screen now ends with "Play my brief".
- One large play and pause button, low on the screen. It changes shape while playing, from a round button to a squarer one.
- Previous and next story either side, both larger than the 48px minimum.
- The picture for the current topic, reusing the card art, so the screen feels like the carousel you chose from.
- One line on why the story is here and where it came from ("You ranked Business & markets second · Sample source").
- A text version of what is spoken, behind a "Read the text" button, and a progress bar split by topic.
- Lock screen, headset and car controls wired through the browser's media controls.
- The brief is a labeled sample. There is no audio or real news, and playback is a timer.

**Didn't work:** Not yet known. Not tested with people. Not checked with a real lock screen, headset or car, a screen reader, reduced motion, 200% text, a touch device, or the loading, offline and stale states.

**Need to push on:** make the prioritization integration more clear. communicate that order operates like a scale. On player screen, bring elements together for less division, more cohesion. Explore background elements and motion, emphasis on words during speech for easy follow along if user has app open.

**Decided:** Skip buttons instead of a scrubber, since dragging doesn't fit hands-free listening. Still open: real audio, the sample copy, whether the picture should move while listening, how a story's source and original are shown, and what the screen does when the brief can't load.

**How AI helped:** Claude proposed the layout from the rules in CLAUDE.md, built it, and checked the controls and layout in a browser at phone width. _Add or correct._

![Ready](4-ready.png)
![Player](5-player.png)
![Player with text](5b-player-text.png)
