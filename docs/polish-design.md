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

First batch: implemented and verified in `guidance-polish-1`.

Items 5 through 15: implemented and verified for `remaining-polish-1`. No balance changes are part of this release.

- Current job and skill links jump to and focus their existing rows, including after death. Guidance links open the relevant job, skill or shop row.
- Shop lists the remembered plan. Temporary purchases no longer replace an earned plan; Save current loadout explicitly replaces it. Restore names restored items and separates locked requirements from unaffordable net income. Existing saves and backup format remain compatible.
- The first Orb announces its XP bonus and the loadout shortcut.
- On mobile, scrolling collapses the portrait and secondary profile details while retaining age, lifespan, cash, income, happiness, training links and tabs. At both tested widths the scrolled controls measure about 159 pixels high. Full details return at the top.
- Negative projected shop income includes savings runway in game days. The player can still deliberately equip a deficit.
- The Super Heart screen folds optional shop guidance under Continue this life. The disclosure survives ticks and tab changes.
- Payout forecasts name the first threshold beyond the projected total when appropriate. Void 908.11 plus 284.52 correctly leaves 7.37 to 1200.
- Relevant alignment and Void milestone forecasts explain the resource versus XP memory tradeoff when the career climb is unfinished.
- Shop compares current job and skill XP before and after a proposed equipment or property change using the production rate function with an isolated loadout argument. Rendering previews does not change the save.
- Amulet and Heart guidance can identify one available, sustainably affordable upgrade that improves the currently trained job or skill before a reset. Advice follows the current training effect rather than the item's label.
- Evil and Angelic have separate short age 300 passages inside Amulet only. Their mechanics remain mirrored.

## Verification of the remaining improvements

All core regression checks, prior earned Orb and Heart checks, loadout backup round trips, and nine Chromium control stability checks passed. New earned checkpoint checks compare the candidate with published commit `92bfd867f332b569a6a01853db0e70e36abe1bba`: all task XP rates, income, lifespan, happiness, payouts, a minute of foreground progression at developer speed 1, and every available reset match across six alignment, early Void, late Void and finale checkpoints.

New functional tests cover independent loadout plans, explicit saving, restoration reasons, plan retention through Rebirth, preview purity and agreement with actual equipment, deficit runway, following thresholds, relevant upgrade advice and finale disclosure. The existing ten minute 1× Wraith replay also passed.

Chromium checks at 320 by 640 and 390 by 844 cover active row navigation, sticky header compaction, focus and scroll retention, navigation after death, temporary purchases, explicit plan saving, storage restoration, the first Orb notice and finale disclosure across renders and tabs. Screenshot inspection confirms the compact overview and active row remain visible without horizontal overflow. These are browser and checkpoint regressions, not a new full campaign or a physical iPhone Safari test.

Runnable regression entry points in the repository are `verify.cjs`, `polish-check.cjs` and `remaining-polish-check.cjs`. The latter two use earned fixtures retained in the working project's QA directories; mechanics comparison in the latter uses the pinned published commit above. Browser evidence and harnesses are retained under `qa-planner/remaining-polish` in the working project.
