# Build 28 — phone video regressions

Date: 26 November 2026 (Europe/Istanbul). Marketing version: 0.9.19. Build: 28.

## Evidence and changes

User identified the supplied 07.52.45 phone recording as Build 27. Its preparation views were too small, doorway customer sprite strips leaked extra characters, arrival registration errors persisted, and delivery responses sometimes arrived late. Earlier desktop success does not establish physical iPhone success.

- Clip doorway customer sprites to a single character; keep pickup captions clear of controls. Canonical matching orders clear stale registration errors; late accepted arrival responses recover without another registration POST.
- Follow Melo during portrait preparation even with three tables; restore the full café afterward. Preserve existing artwork and wardrobe.
- Pickup customer waits outside. Melo stays inside; the bag travels outward during the 700 ms handoff. Table service still moves Melo and the tray together.
- A single read-only status lookup starts two seconds after a pending delivery. It accepts only a canonical served order belonging to the current account. It never resends a delivery or grants a speculative reward. Missing/open/failed status retains the bounded timeout and existing same-order recovery.
- New-player hints span the action row rather than narrowing the Prepare button.

## Verification

PASS: full npm test suite (exit 0), plus focused Build 26/27/28 and service-delivery regressions, including late arrival, wrong context, lost committed delivery response, double taps, close/reopen, same UUID retry, one reward, and pickup positioning.
PASS: Safari/WebKit at 375×667 with generated game bundle: zero/two entrance guests, sprite clipping, captions clear of controls, three-drink automatic preparation with walking/mixing/carrying, Table 1/2/3 deliveries, three consecutive pickups, TR/EN tutorial skip. Observed BUILD28_BROWSER_PASS. This run preceded the final automatic delivery-status lookup; that lookup is covered by the deterministic delivery tests.

Physical iPhone verification: BLOCKED — no connected phone automation; supplied video proves Build 27 defects, not Build 28 success. Live server latency improvement is not measured. Apple Sandbox purchases are outside these fixes.
TestFlight Build 28: Xcode confirmed upload complete on 26 November 2026 at 17:55 Europe/Istanbul, TestFlight Internal Only. Apple TestFlight availability confirmed by email at 17:57:54 Europe/Istanbul to barisgur@gmail.com (message 1a2185cf53d83ad9). Archive: Cafeverse 26.11.2026, 17.50.xcarchive. Archived marketing version/build and generated Web/index.html SHA match verified. Shell codesign trust verification returned CSSMERR_TP_NOT_TRUSTED; official Xcode distribution validation and upload subsequently succeeded. Source commit: e326193. Physical device tests remain unverified.
