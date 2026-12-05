# Progress Knight progression guidance and polish

The next polish pass makes existing progression easier to understand and act on. It addresses the three testers’ latest findings without changing rebirth, alignment, prices, unlock requirements or earned rewards. Work is split into reviewable batches; unfinished items remain listed below.

## First batch

1. **Survival guidance after major resets.** Show the existing age 200 survival route before payout targets when current lifespan is too short, including after the first Orb and in early Void. Name the secured Orb and remaining path. Acceptance: the earned age 70 first Orb and Void 1 checkpoints name Immortality and the XP memory tradeoff before suggesting payout training. Remove the warning once lifespan reaches the target.
2. **Correct alignment payout labels.** Evil control, Blood meditation, Pure Heart and Spiritual Meditation must describe base alignment gained on Embrace, not on Rebirth. Acceptance: Skills names the correct action; ordinary Rebirth still grants memories only and Embrace still clears memories.
3. **Prominent ready Orb claims.** Put the ready Orb button and confirmation before Next steps, the completed checklist and competing reset buttons. Preserve the original layout and artwork. Acceptance: each ready Orb has one claim button, claiming still checks eligibility, and cancel leaves the save unchanged.
4. **Second Heart readiness and reset disclosure.** Lead the guide with Second Heart ready when eligible. Explain that claiming clears coins, property, equipment, levels, XP memories and shop earnings, while keeping Void and permanent bonuses. Acceptance: confirmation describes the actual reset; optional Embrace remains available without being the recommended next step.

## Following batches

5. **Current training navigation.** Show compact active job and skill links in the sticky overview, and jump to their existing rows. Make named guidance requirements navigable where useful. Preserve catalog ordering, fixed tab sizes and scroll stability. Test a late Void save whose active row starts over 2300 pixels below the top.
6. **Explicit remembered loadout management.** List the saved property and equipment. Separate equipping for this life from replacing the remembered plan. Report restored item names and distinguish locked from unaffordable selections. A temporary Tent must not silently replace a saved Cottage. Keep opt-in restoration and affordability rules, and preserve old save compatibility.
7. **Announce the first Orb shortcut.** Explain the earned loadout restoration feature alongside the Orb XP reward. Show actionable restrictions when nothing can yet be restored; do not automatically buy equipment.
8. **Compact mobile overview.** Reduce the 195 pixel sticky area measured on a 320 by 640 screen, keeping tabs, age, happiness and income accessible. Explore collapsing secondary details on scroll rather than redesigning the UI. Test both 320 and 390 pixel widths, touch targets and stable focus.
9. **Deficit runway.** Add game days of savings remaining to negative projected shop income, including less than one day. Preserve intentional deficit purchases and existing automatic release behavior.
10. **Post fusion closure.** Put optional shop rebuilding guidance behind a Continue this life disclosure, keeping the milestone art and permanent reward recap prominent. Preserve disclosure state through ticks.
11. **Forecast the following resource threshold.** When a payout crosses the next milestone, also show the first threshold beyond the projected total and its remaining gap. Acceptance example: 908.11 plus 284.52 gives 1192.63, leaving 7.37 to 1200. Do not suggest an already satisfied threshold or fabricate a final milestone.
12. **Explain reset tradeoffs at relevant checkpoints.** When Embrace reaches a resource milestone but the career ladder is unfinished, briefly explain that it clears levels and memories; Rebirth can prepare a stronger next attempt. Keep both actions and avoid implying one policy always wins.
13. **Show upgrade training value.** Add current job and skill XP change previews beside shop net income where an upgrade affects them. Evaluate swaps with the actual effect functions, without mutating the save. Keep these functional numbers concise, without shop story text.
14. **Use earned upgrades before resetting.** Add a short contextual Heart or Amulet prompt when a newly available upgrade helps the current target. Avoid repetitive notices or recommendations for irrelevant gear, such as Magic XP equipment while training Absolute Wish. Keep career replay and reset losses intact.
15. **Alignment identity at age 300.** Give Evil and Angelic a distinct brief narrative moment tied to existing training choices. Keep it inside the Amulet tab, preserve mirrored mechanics and avoid extra story in Jobs, Skills or Shop. Lower priority than functional guidance.

## Protected design

- Rebirth grants XP memories; Embrace grants the chosen resource and clears memories. No combined payout.
- Both Orbs and the end of the current life remain necessary for the first Heart. No additional currency or age gate, free lifespan or starting XP.
- Heart scaling, Super Heart bonuses and all career prerequisites remain unchanged.
- Keep intermediate and late shop costs. The tested upgrades had useful training windows; blanket discounts would undo that progression.
- Keep the five minute offline cap and its explicit notice. Changing offline pacing requires a separate balance decision.
- Keep the established art, original row layout, next locked preview and stable mounted controls.

## Evidence and validation

The planner, casual and veteran reports are stored in `qa-planner/polish-round2/REPORT.md`, `qa-casual/polish-round2/REPORT.md` and `qa-veteran/polish-round2/report.md` in the working project. These are automated campaigns using production rules at developer speed 1, with separate real Chromium control checks, not continuous human play sessions.

Planner completion was 165.58 simulated active hours; veteran completion was 167.531. The casual campaign stalled at Void 1 for eight repeated lives, then completed with the same visit cadence after prioritizing survival: 449.951 simulated elapsed hours and 141.451 active hours. The fix targets the missing guidance, not a faster resource curve.

For each batch, replay earned problem saves, run core progression and save regressions, and test affected controls at 320 and 390 pixel widths. Check cancel, confirm, death, rebirth, reload and timed rendering where affected. A UI-only change should leave resource gains and reset results identical. Publish tested batches to GitHub Pages with an updated cache revision; report completed and pending items separately.

## Delivery status

First batch: implemented and verified for release `guidance-polish-1`. Core regression checks, earned checkpoint tests and nine Chromium control regressions passed. Both Orb claims, confirmation ordering, cancellation and actual claims passed at 320 and 390 pixel widths. At 320 pixels the ready Orb button begins around 709 pixels down instead of the previously measured 1540; compacting the header remains separate work. Items 5 through 15: planned. No balance changes are part of this pass.
