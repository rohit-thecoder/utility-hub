# QuiikTool

Next.js browser-first utilities. Use Node.js or Vercel, not static export for API routes.

## Local development

```sh
npm ci
npm run dev
npm run test:youtube
npm run verify:tools
npm run lint
npm run build
```

Copy .env.example to .env.local for local configuration. Never commit keys.

## Vercel production checklist

- Set YOUTUBE_API_KEY (server-only) in Vercel Settings > Environment Variables, enable YouTube Data API v3 in Google Cloud, restrict the key to that API and monitor quota. Redeploy. No scraping fallback: missing credentials return an explicit unavailable response.
- Set RAPIDAPI_KEY only with an authorized, working caption provider subscription; its endpoints may require provider-specific configuration. Manual caption analysis works independently.
- GROQ_API_KEY is optional for user-owned media transcription (4 MB max on this deployment). Pasted transcript analysis is local; automatic arbitrary-video captions are not provided.
- Confirm NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_CONTACT_EMAIL and NEXT_PUBLIC_ALLOW_INDEXING=true on production, not preview. Verify robots.txt and sitemap.xml.
- Media downloaders and incomplete or misleading tools are excluded from the active catalog; their existing routes show maintenance notices and noindex. Re-enable individual tools only after implementing and testing them.
- ads.txt and the existing AdSense verification meta tag remain intact. Manual ads require genuine numeric slot IDs; placeholders and download interstitials are disabled. Configure Google-certified consent management and review ad placement before enabling ads. Google determines approval; this code cannot guarantee approval.
- Verify contact email delivery and review legal notices for actual service practices. Check the production URL and run real-video, invalid-link, quota-failure, mobile, download and calculator smoke tests.

## Restored utility modules

Text, image, file, browser-device and network utility workspaces now cover 93 additional routes. The active catalog excludes AI image enhancement, PDF rendering/OCR/encryption and Instagram/Facebook media downloaders until real dependencies or authorized integrations are available. Browser-specific media features must be tested on Chrome, Firefox, Safari and mobile. Some tools are explicitly estimates (token count, keyword coverage, network speed), lossless PDF rewriting, visual signing, or manual previews. No external scripts or new npm dependencies were added.

## Advanced utilities

AI Image Enhancer uses the trained UpscalerJS default 2× ESRGAN model; PDF to JPG and scanned PDF OCR use PDF.js and Tesseract.js; Protect PDF uses AES-256 via @pdfsmaller/pdf-encrypt. Browser assets are prepared from pinned upstream npm tarballs by `npm run prepare:advanced` (automatically before `npm run dev` and `npm run build`); an internet connection is needed for initial preparation, and npm and tar must be available. Generated assets are not committed, and no changes to the existing dependency lockfile are required. Review output and test encrypted documents in a separate PDF reader. OCR language files may be fetched by Tesseract.

The two Meta media download routes have been retired from the public catalog and the API returns HTTP 410. Use platform-native download/export features.

## Production readiness checks

Run `npm run verify:tools`, `npm run test:youtube`, `npm run test:restored`, `npm run test:production`, and `npm run build`. With the development server running, `npm run smoke:production` checks HTTP responses for all 170 tool routes and ten main/legal/metadata routes. Set `SMOKE_BASE_URL` to test production and `SMOKE_EXPECT_INDEXING=true` to assert production crawling is allowed. It does not upload files, call paid API endpoints or simulate clicks. Browser end-to-end tests with real sample files are still required, especially media codecs, OCR and AI inference.

The API guard uses per-instance bounded memory limits (20 YouTube metadata, 8 captions, 3 hosted transcription, 5 authorized media, 4 speed downloads, 30 pings per IP per minute plus per-instance global caps). These are not distributed rate limits; deploy Vercel Firewall or a shared rate-limit store and upstream quota ceilings for robust cross-instance protection. No IP or input is persisted by the limiter. Request bodies have explicit size limits. Provider access remains configuration-dependent. AdSense verification is preserved; manual and Auto Ads are not activated by this update.

Each registered tool now has its own practical guide, example and limitation. Tool workspaces use dynamic imports to avoid loading unrelated implementations on initial navigation. Verify production environment variables and run browser/device tests before advertising.

## Content quality and AdSense review (December 5, 2026)

Ten practical workflow guides and an editorial policy are linked from the homepage, footer and relevant tools. Sitemap entries exclude hidden tools and omit synthetic last-modified dates. Production indexing defaults to on when not explicitly disabled; Vercel preview builds remain noindex. Explicit NEXT_PUBLIC_ALLOW_INDEXING=false still blocks production crawlers, so verify the Production environment and redeploy with true if needed.

Before resubmission, run the complete build/test suite and HTTP smoke check against the live domain, exercise visible tools with non-sensitive fixtures, verify provider credentials and contact delivery, and monitor genuine usage in Search Console. Keep ads off until approval and applicable consent controls are in place. No traffic or approval is guaranteed.

### Second-pass tool quality fixes

Core calculations now use explicit formulas and finite input validation. Image resizing accepts an explicit longest edge; duplicate output names in ZIP files are preserved. Caption templates respect tone and engagement rejects invalid counts. Regex runs in a time-limited worker. Hidden tool routes are no longer generated. Run npm run test:production and the production smoke checks; browser interaction and external provider validation remain necessary.

## Browser and live verification

The Site quality verification GitHub Actions workflow builds the production app locally on every main push, checks the catalog, renders every published tool and content route in desktop and mobile Chromium, runs deterministic interactions for selected tools and tests API validation and local error contracts. Render checks are not exhaustive functional tests; real hardware, format-specific uploads and provider-backed operations require additional fixtures. Results are uploaded as JSON artifacts. Run the workflow manually with live=true after Vercel reports Ready to check the public production domain and one public YouTube metadata request. Set optional repository variables INSTAGRAM_QA_URL and FACEBOOK_QA_URL only to posts you have permission to use. Missing fixtures are reported as not verified, never as successful. Groq transcription requires a permitted audio fixture and is not automatically billed. No simulated visitors, ad clicks, or traffic generation are used. Local browser tests do not visit the live domain. Google indexing and real search traffic must be verified separately in Search Console.
