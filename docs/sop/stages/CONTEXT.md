# stages - the client pipeline

Research, design, build, rank, hand over, learn. One client moves through these folders in order.
These files hold no rules: they say which rule file to load for a stage, what comes out and what checks it.
The steps are in [the lifecycle](../00-client-lifecycle.md), the tick lines in [the checklist](../05-master-checklist.md).

| Stage | Job | Gate that opens the next one |
|---|---|---|
| `01_onboarding` | know the business, get the yes | ON-12 |
| `02_design` | win SEO, conversion and look in Figma | DS-11 |
| `03_development` | build what was approved, launch it | DV-11 before upload, DV-13 after |
| `04_seo` | set up once, then every week | SEO-18, then the weekly loop |
| `05_handoff` | hand over, collect proof and referrals | HO-04 before anything is sent |
| `06_reflect` | turn lessons into rules, after every stage | RF lines ticked |

Factory (same for every client): the files in `docs/sop/`. Product (new per client): the client's private folder
`/mnt/project-files/plumber-king-agency/clients/<slug>/` and `clients/<slug>/` for site code.

Broken on purpose: ICM keeps a stage's `output/` next to its contract. Ours goes to the client's private folder, because this repo is public.
Status is the client's checklist copy (which lines are ticked) and the status line of the client's record in `pk-brain`.
