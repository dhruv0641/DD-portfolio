# Portfolio redesign — audit and release checklist
## Branches
- Backup: `backup/production-2026-12-05` (source-code snapshot of main; not a database backup).
- Work: `redesign/recruiter-first-portfolio`.
- Do not merge until preview checks and content review pass.

## Sources and limitations
- Public indexed LinkedIn profile (https://in.linkedin.com/in/dhruvdobariya), approximately two months old at review: education, listed credentials and public learning activity.
- User-provided resume, internship completion certificate dated 21 November 2026, project descriptions and security learning roadmap.
- Repository source, indexed portfolio and public repositories JourneX, PodX and ZeroMe-AI. JourneX and PodX READMEs inspected.
- Direct live portfolio and LinkedIn page retrieval was unavailable. Current authenticated LinkedIn data and actual Supabase rows could not be audited in full.
- Vulnux employment start is recorded in the resume; current end date is not confirmed. Do not claim present employment.
- No employer metrics, confidential screenshots or unverified client recommendations are published on the new homepage.

## Audit and resolution
| Finding | Resolution |
| --- | --- |
| Outdated ongoing internship language and inconsistent professional title | Documented internship dates, clear AI/security positioning |
| Duplicate education and arbitrary proficiency ratings | One degree record; practical skills grouped by discipline |
| Unsupported sample projects, leadership claims, scores and endorsements | Curated project summaries and listed credentials; no sample claims on homepage |
| AI/cloud security learning confused with professional specialization | Separate learning section |
| Heavy visual demonstrations, desktop-first spacing, complex navigation | Mobile-first responsive grids, sticky navigation, mobile quick navigation and direct CTAs |
| Global copy/shortcut blocking and hidden scrollbars | Public shell restores standard browser behaviors; existing editor shell retained |
| Incorrect sitemap domain | Correct production domain, actual article URLs |
| Raw markdown HTML inserted directly into article DOM | React token rendering; raw HTML displayed as text; restricted URL protocols |
| Generic fallback articles | Empty fallback rather than unverified sample writing |

## Content and CMS policy
Reviewed public career content lives in `src/lib/portfolioContent.ts` deliberately, so outdated CMS records cannot overwrite it. Existing editor, database, auth and contact action are unchanged. Journal remains CMS-driven; resume and contact links use profile/settings. Homepage career fields, projects, and credentials are not automatically synced from the editor in this revision. A subsequent reviewed CMS publishing workflow is recommended; do not delete existing records. Validate credential titles and dates, recommendation permissions, and employer disclosure before release.

## Release validation (not completed in chat)
- Vercel website and admin preview builds pass.
- Desktop: 1440px and 1280px, tablet: 768px, mobile: 360px and 390px; landscape, keyboard-only and reduced-motion.
- Verify mobile menu, bottom navigation, all anchor destinations, no overflow, no content hidden by sticky bars.
- Verify resume URL if provided, LinkedIn/GitHub links and project repositories.
- Verify journal index/article, code blocks, lists, images, tables and links.
- Verify contact form using a test submission with approval; verify editor authentication separately.
- Check accessibility, contrast and Lighthouse on actual deployed preview.
- Review live CMS blog records; confirm LinkedIn credentials against the latest profile.
- Verify domain deployment after merge; rollback using GitHub revert if needed.

No native app or offline service worker is included; manifest supports standalone web-app presentation.
