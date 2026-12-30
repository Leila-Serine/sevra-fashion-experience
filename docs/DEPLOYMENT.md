# Deployment and rollback

[Production](https://sevra-fashion-experience.vercel.app) · [Source](https://github.com/Leila-Serine/sevra-fashion-experience) · [Checks](https://github.com/Leila-Serine/sevra-fashion-experience/actions)

| Setting | Value |
| --- | --- |
| Hosting | Vercel, existing Hobby workspace |
| Git source | Leila-Serine/sevra-fashion-experience, main |
| Root | Repository root |
| Framework | Next.js preset |
| Package manager | npm with package-lock.json |
| Build | npm run build → next build --webpack |
| Output | Next.js managed .next output, no directory override |
| Local validation | Node 24, npm ci, npm run lint, npm run typecheck, npm run build, npm test |

## Environment

No application credentials are required. features/origin.ts resolves SITE_URL, then the HTTPS origin from VERCEL_PROJECT_PRODUCTION_URL, then localhost:3000. The value is read at build time for social previews, sitemap and robots. Use SITE_URL only for an explicit canonical origin. TEST_ORIGIN controls browser tests and is not an application setting.

## Publish

Push a reviewed change to main. The connected Vercel project builds automatically. GitHub Actions installs the locked dependencies, checks lint and types, builds, installs Chromium and tests the production server. The two services run independently. Confirm both results for the exact commit.

## Verification

Open a fresh HTTPS session at the production URL. Check /robots.txt and /sitemap.xml, open /lookbook/fluid-form and /product/bias-gown directly, then test the interactive study, pointer zoom and DZD totals. To repeat the checks in PowerShell with Chrome installed, run from the repository root.

```powershell
$env:TEST_ORIGIN="https://sevra-fashion-experience.vercel.app"
npm test
node tests/audit.mjs
node tests/signatures.mjs live
Remove-Item Env:TEST_ORIGIN
```

## Recovery

In Vercel Deployments, select the last healthy production build and use the available rollback or promote action. Verify the production alias and rerun the checks. Revert the faulty commit through a reviewed Git revert on main so the next deployment carries the correction. Keep both builds available until verification is complete. No customer database migrations are involved.
