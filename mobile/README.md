# Zambia iPhone preparation

## Catalogue release preparation — 4 December 2026

The owner approved a catalogue-only iPhone release while commercial payments are unavailable. All seven physical-shopping entries now set `catalogOnly: true`. This applies to the bundled iPhone copy only; it does not change the websites or published Android apps.

Catalogue mode blocks checkout, payment requests and order persistence at their entry points, including direct calls with an existing cart. The interface explains that ordering is unavailable, preserves search and product browsing, labels the bag as a saved selection, and replaces payment/delivery promises with catalogue information. The previous confirmed-payment path remains covered by tests for a future separately validated commerce release.

Local checks execute 11 tests against each of the seven pinned source revisions and build each web bundle. The build manifest records `catalogOnly`. Genuine iPhone capture runs on preparation pull requests and produces 15-, 35- and 90-second images for inspection; it does not sign or upload apps. The earlier AgroMall capture completed but still showed a loading collection, so it was not uploaded as a store screenshot.

**Product-data blocker:** the shared ZedGlow/AgroMall `/api/products` service returned HTTP 502 with `UPSTREAM_ERROR`, upstream 403 and the message “You are not subscribed to this API.” Restore the provider subscription/access and re-test live product loading before public submission. No subscription was purchased or API credentials changed. Visual QA remains required. Update store descriptions, review notes and privacy disclosures for catalogue-only behaviour, select the new signed build and replace screenshots to match it before submission.

This directory prepares existing Zambia storefronts for iPhone. It does not change the live sites or their Android releases. The catalog in `apps.json` records all 11 existing apps and pins the source commit for each one. All 11 explicit bundle IDs and App Store Connect app records have been created and independently verified through Apple's API. Signed version 1.0 (build 1) of all seven physical-goods apps has been uploaded successfully. No Zambia app has been submitted for beta review or public App Store review.

## Build coverage

| App | Source repository | Current lane |
| --- | --- | --- |
| ZedMall | zedmall-site | Signed iPhone build uploaded |
| ZedGlow | zedglow-site | Signed iPhone build uploaded |
| Mwanako | zedbaby-site | Signed iPhone build uploaded |
| Chipazi | zedtech-site | Signed iPhone build uploaded |
| Kayachi | zedhome-site | Signed iPhone build uploaded |
| Zuwango | zedsolar-site | Signed iPhone build uploaded |
| AgroMall | agromall-site | Signed iPhone build uploaded |
| Vochira | zedcards-site | Digital vouchers: product/payment eligibility review |
| Chibwenzi | zedmatch-site | Dating: native authentication, purchases and moderation verification |
| Lernoto | orizis-academy | Learning: native authentication, digital purchases and account deletion |
| RELJOB | SWIPEJOB | Jobs: native authentication, membership/payment classification and account deletion |

The seven shopping builds bundle the existing HTML, public client assets, Firebase JavaScript SDK, Tailwind styles and Font Awesome. Product data, product images, payment services and Google Fonts still require a network connection. Each app receives its existing brand icon and a matching launch image. The shared native project comes from the pinned, already-built POKERTEN Capacitor template; its display name and assets are replaced and its bundle ID is overridden for the archive. No POKERTEN web content or signing credentials are included.

The bundled checkout now requires an explicit successful payment result. A missing, simulated, unreachable or failed payment service returns the customer to checkout instead of saving an order and displaying success. Tests execute the actual storefront handler with unsuccessful and successful payment outcomes. This fixes the client fallback; it is not a full audit of server-side payment, voucher, fulfillment or order persistence logic.

## Local verification

Requires Node 22 or later. Clone the desired source repository at its pinned commit, then run:

```sh
npm ci --prefix mobile
SOURCE_DIR=/absolute/path/to/source APP_KEY=zedglow npm test --prefix mobile
SOURCE_DIR=/absolute/path/to/source APP_KEY=zedglow npm run build --prefix mobile
```

The CI workflow runs those checks for all seven shopping apps on macOS with Xcode, syncs Capacitor and creates unsigned device archives. It verifies each archive's bundle identifier, display name and packaged assets. All seven passed in [run 40966962639](https://github.com/aaciyoni-bot/zedmall-site/actions/runs/40966962639). Artifacts explicitly say `UNSIGNED`; they cannot be installed through TestFlight and have not been submitted to Apple. The validation workflow requires no signing secrets and does not upload to Apple.

## Signed TestFlight workflow

`zambia-testflight.yml` selects one physical-goods app or all seven when manually dispatched. Changes to that workflow file on the restricted `codex/apple-zambia-20261030` branch also run the seven-app batch; other file changes do not trigger an upload. It uses the same pinned source/template, repeats checkout tests and packages assets, validates the app-specific distribution profile, signs and verifies the archive and exported IPA, then uploads to App Store Connect for processing. Upload does not submit the app for either beta review or public App Store review.

All seven App Store distribution profiles have been created with the existing distribution certificate. Their active status, CMS signatures, team IDs, bundle IDs, certificate and expiry were verified. Profile resource IDs are recorded in `apps.json`. An isolated `zambia-ios` GitHub environment has been created and restricted to branch `codex/apple-zambia-20261030`.

The environment requires `APPLE_DISTRIBUTION_P12_BASE64`, `APPLE_DISTRIBUTION_P12_PASSWORD`, `APP_STORE_CONNECT_API_KEY`, and `APPLE_PROVISIONING_PROFILES_GZIP_BASE64`. The last value is a base64-encoded gzip containing a JSON map from bundle ID to base64 profile. The seven profiles exceed GitHub's 48 KB per-secret limit as raw JSON; the validated compressed value is 29,260 bytes. The workflow decodes only the selected app's profile to a private runner file and never prints the map or profile content. No secret values belong in this repository, the app, or build artifacts. The current Apple API key can read app/identifier state and upload builds, but registration requests returned 403, so identifiers and profiles were registered through the account UI.

The approved existing distribution certificate, its password, Apple upload API key and seven app-specific profiles are now installed in the restricted Zambia environment. Only their names were verified in the settings UI; no secret values are included in this repository. The runner deletes its temporary keychain, provisioning files and API key after use.

The initial signed upload is [run 41007937094](https://github.com/aaciyoni-bot/zedmall-site/actions/runs/41007937094), version 1.0, build 1. All seven jobs succeeded, including checkout tests, archive/export signature checks and Apple validation/upload. Each job produced a signed IPA artifact, retained for 14 days. As of 2026-10-30 06:58 UTC, Apple's API reports `VALID` for all seven apps, including AgroMall, with internal state `READY_FOR_BETA_TESTING` and external state `READY_FOR_BETA_SUBMISSION`. Delivery IDs and verified status are recorded in `apps.json`.

The account owner explicitly authorized the export-compliance declarations for these seven builds. The declarations were saved through App Store Connect, and a subsequent API read verified `usesNonExemptEncryption: false` on every build. The reviewed storefronts and native dependencies use operating-system HTTPS rather than bundled encryption implementations. The upload API key cannot update this field (Apple returned 403), so future declarations require an appropriately authorized account route. Reassess encryption if dependencies or implementation change. This is separate from completing device QA, external beta review and App Store review.

## Release work still required

1. **Production payments and order fulfillment.** Read-only health checks found `paymentsEnv: sandbox` on zedmall-site, zedglow-site, zedbaby-site, zedtech-site, zedhome-site and zedsolar-site Vercel backends. AgroMall's configured payment URL uses the same ZedGlow backend. A configured gateway is not evidence of a working production payment. Confirm the merchant's live account and test payment, transaction reference, order persistence, fulfillment and refunds before public release. No payment or order was initiated during these checks.
2. **Device QA.** Compile success alone does not verify native-origin CORS, live catalog requests, checkout, deep links, safe-area layout, keyboard behavior, or accessibility. Test these on an iOS simulator and a device; obtain genuine iPhone screenshots.
3. **Four distinct app flows.** Vochira's catalog includes third-party digital gift cards, game credits and crypto vouchers; determine the eligible iOS offering and payment route before porting it unchanged. Chibwenzi requires native sign-in and verification of reporting, blocking, deletion and digital entitlements while preserving its existing free limits. Lernoto sells digital courses. RELJOB uses Google popup login and sells relocation memberships; verify the actual service classification and deletion flow. Do not silently remove functionality or change prices/quotas to force a submission.
4. **Apple setup.** All 11 app identifiers and App Store Connect records, plus distribution profiles, signing secrets and build-1 export declarations for the seven shopping apps, are complete. Finish privacy/age-rating/support metadata and review access; test with TestFlight before App Store review. Existing Android approval does not establish Apple approval. Separate storefronts need a clear, distinct customer purpose under Apple's minimum-functionality and duplicate-app rules.

### pawaPay activation check

The owner reported abandoning pawaPay because Airtel was unavailable. On 2026-10-30, pawaPay's [official provider reference](https://docs.pawapay.io/v2/docs/providers) lists Airtel Zambia as `AIRTEL_OAPI_ZMB`, with `PROVIDER_AUTH` deposits in ZMW. This matches ZedMall's existing provider mapping. The [Zambia Airtel pricing section](https://www.pawapay.io/fees) says there are additional launch requirements and directs merchants to Sales. Public coverage does not establish activation or eligibility for this merchant.

Before replacing the integration, confirm Airtel Zambia collections eligibility and activation for the merchant's production account. Its enabled providers can be checked through the authenticated, read-only [active configuration endpoint](https://docs.pawapay.io/v2/api-reference/toolkit/active-configuration), filtered to `country=ZMB` and `operationType=DEPOSIT`. This account-specific configuration has not been retrieved. ZedMall's live health endpoint still reports `paymentsEnv: sandbox`; no production credentials were changed and no payment was initiated.

Apple references: [Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (sections 1.2, 3.1, 4.2, 4.3, 4.8 and 5.1.1), [register an App ID](https://developer.apple.com/help/account/identifiers/register-an-app-id/). Native tooling: [Capacitor iOS](https://capacitorjs.com/docs/ios).

No Zambia app has been submitted for beta review or public App Store review. Signed build uploads do not establish commercial release readiness.
