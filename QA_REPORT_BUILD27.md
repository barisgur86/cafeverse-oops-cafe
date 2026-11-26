# Build 27 — preparation and service animation repair

Marketing 0.9.19; iOS build 27. Branch fix/build27-restore-preparation-service-motion, based on distributed Build 26. Player saves, economy, backend and transaction settlement unchanged. No source image was regenerated or deleted.

## Reproduced causes

- Preparation: an existing idle wake timer prevented wakeScene from scheduling immediate requestAnimationFrame work when a walk began. A baseline test against Build 26 fails: at 100ms Melo is still at translate(550 475), with no prompt walking frames. The timer is now preempted when motion/mixing starts; idle/background throttling remains intact.
- Service: the service host was stationary while a detached tray/bag moved. The existing character and saved outfit now accompany the 700ms handoff; the duplicate stationary host is hidden during movement and the final pose stays at the handoff point. Both pickup entry paths use the same actual door/customer scene.
- Build 26's cropped drink screenshots introduced rectangular background patches. The original café cup SVG renderer is now shared with the service tray; the existing vector artwork is reused exactly instead of screenshot crops.

## PASS

- Full npm test suite, including preparation, service/recovery, cloud/auth, StoreKit validation, economic idempotence, account isolation, outfits and existing asset checks.
- New preparation regression: immediate walking frames within 100ms, visible blender mixing, carried product and return home. Baseline failure saved under task outputs/release-0.9.19-27/baseline-motion.log.
- Table 1/2/3 and pickup: saved character/outfit moves with handoff, no duplicate stationary host, same visual retained until completion, correct final position, one POST and one reward despite rapid double tap. Delayed response/loss/check/retry and close/reopen coverage remains active.
- Connected Chrome at 375×667: actual two-drink automatic preparation, immediate walking, blender, both drinks carried to the tray and return; three table and three pickup handoffs, with 82–84 sampled frames and both product/host transforms reaching their destinations. TR/EN skip/reopen checks passed. Final clean-cup bundle was tested again.

Browser QA is disposable/local and is not a physical iPhone test. Initial browser fixture run was blocked by its synthetic jump-to-level-10 popup; clearing only that fixture popup allowed the actual flow to execute. No live player data was changed.

## Delivery

Implementation commit 27d6e2e. Xcode Release archive succeeded at 04:39 Istanbul; archived Info.plist confirms 0.9.19 / 27, strict deep codesign verification passed and archived HTML SHA-256 matches the final tested bundle. TestFlight Internal Only distribution is currently waiting at Signing Cafeverse.app. The pipeline log ends at the codesign invocation; no upload success or tester availability is claimed. The macOS SecurityAgent UI is blocked by automatic computer-use safety, so a pending key-access prompt cannot be inspected or completed by the agent. User was asked to approve it if present. Physical iPhone appearance and actual player confirmation remain unverified. Build 26's prior real-device/Sandbox/two-device limitations are not certified by this animation repair.

Files: iso-cafe.js, appearance.js, service-board.js/.css, shared-appearance/service-restore assertions, build27-motion test and disposable build27-browser-local harness; central build metadata and npm test list. No backend deployment required.

Git push remains blocked by missing CLI HTTPS credentials; no PR or merge is claimed. No native Swift/server economic logic changed.

Subsequently confirmed Apple tester availability: 2026-11-26 04:48:57 Europe/Istanbul. Gmail message 1a2158aa5afa7069, subject Cafeverse OOPS Cafe 0.9.19 (27) for iOS is now available to test. Distribution is no longer blocked; physical appearance confirmation remains separate.
