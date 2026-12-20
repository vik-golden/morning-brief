# 05. Topic carousel

Date: 2026-12-20
Commit: not yet committed

> Drafted by Claude from our working session. Rewrite in your own words.

**Question:** Can the silhouette cards replace the pills as the real topic screen, and still be quick to scan and choose from?

**Tried:** Moved the iteration 4 cards into the app.
- A horizontal carousel of tall cards that snap into place. The next card peeks in from the edge to show there is more.
- Weather and Business & markets use the silhouette art as stills. The other ten topics use calm purple placeholder cards with their icon.
- Selected cards show a checkmark, a ring, a squarer corner and a small lift, so selection doesn't rely on color alone.
- Each card is a button with a text label, so keyboard and screen reader use matches the old pills. The picture is decoration only.

**Didn't work:** Not yet known. Not tested with people, a screen reader, reduced motion, 200% text or a real touch device.

**Need to push on:** _Your words._

**Decided:** Carousel over pills for now. Still open: motion for the scenes, the other ten topics, how people see all 12 choices at once, and the silhouette credit on the live site.

**Credit:** Silhouettes by Gineton Rodrigues (CC BY 4.0), inspired and remixed. See [CREDITS.md](../../CREDITS.md).

**How AI helped:** Claude ported the cards into React and built the carousel, then checked it in a browser at phone width. _Add or correct._

![Topics](1-topics.png)
![Business and markets](1b-carousel-business.png)
![Weather](1c-carousel-weather.png)
