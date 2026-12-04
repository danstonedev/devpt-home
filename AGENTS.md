# devpt-home: instructions for agents

This file holds the owner's instructions for every agent working in this
repository.

## Owner merge & deploy monitoring direction, 3 December 2026 (all repositories)

Owner direction, 3 December 2026, applies to all repositories: every agent must
monitor merges it performs and fix them if they fail to merge or deploy.

- After merging a pull request to `main`, actively monitor the resulting merge
  and production deploy workflow (`gh run watch` / `gh run view`, which cost
  zero CI minutes) until it succeeds.
- If a merge or deploy fails, immediately inspect the failed run's logs and
  artifacts (free), reproduce and fix the root cause locally, verify the fix
  locally, and open/merge the fix so `main` returns to green.
- Follow the 2 December 2026 CI direction alongside this: never blindly re-run
  a failed workflow to "unstick" it and never dispatch extra hosted CI on your
  own initiative.

## Owner CI direction, 2 December 2026 (all repositories)

Owner direction, 2 December 2026, applies to all repositories. It follows a
hosted-minutes overrun in October and again in early December. Starting a hosted
run that was not needed is not an approved practice. That covers a run an agent
starts itself and a run the owner asks for without knowing it is unnecessary.

- Agents never start hosted CI on their own initiative. That means no dispatch,
  no re-run, and no push made in order to trigger a workflow. A hosted run
  happens only when the owner asks for that run.
- When the owner asks, the agent first checks whether the run is needed and
  says so plainly before dispatching anything:
  - what local verification already covers;
  - whether another run, finished or in flight, already covers the same commit;
  - the narrowest run there is: `check-apps.yml` (Check apps.json) run from
    Actions on the branch, one job that does not deploy. Locally, `npm test`,
    `node scripts/check-apps.mjs` (which adds the live link check),
    `npm run build:public` and, after `npm ci` and
    `npx playwright install chromium`, `npm run test:ui` cover the same ground.
    The deploy workflow has no smaller scope;
  - what the run costs: `check-apps.yml` installs Chromium and runs
    Playwright; a deploy is one job of up to 90 minutes that can wait up to 30
    minutes each for the walkthroughs and the teaching catalog, publishes to
    production, and can requeue itself.

  If the run is not needed, the agent recommends against it. It dispatches only
  after the owner confirms with that information in hand. A deploy always needs
  that explicit confirmation.
- Never run two runs whose candidates overlap. When one head contains another,
  run only the superset, once. Cancel a run as soon as it becomes redundant.
- Never re-run to check, to unstick, or to confirm a flake. Diagnose from the
  failed run's logs and artifacts, which cost nothing, and reproduce locally.
- Local verification is the default gate. The owner decides what merges, so a
  missing hosted run is something to report, not something to fill.

This supersedes earlier directions, and any instruction elsewhere in this
repository, where they differ.

In this repository these start without anyone dispatching them:

- every merge (push) to `main` builds the public site export and deploys it,
  whatever the merge changes, Markdown included;
- closing a pull request into `main` starts a short job that closes its
  preview environment;
- `check-apps.yml` runs every Monday at 13:17 UTC;
- every successful simLAB production deploy from simLAB's `main` dispatches
  this deploy workflow on `main` (simLAB's `refresh_library` job);
- a deploy run queues another deploy run when `main` or the catalog moved while
  it ran, and a failed deploy run requeues itself, up to three retries.

Pushing a branch and opening or updating a pull request start nothing else. So
merging is a push that starts the deploy: when the owner asks for a merge, say
so first. For a change that alters nothing on the site, such as this file, the
owner can choose to merge with `[skip ci]` in the commit message, which skips
that merge's deploy run; the next deploy, from any merge or simLAB release,
publishes current `main`. A deploy run already in flight still sees `main` move
and queues another run. Offer it; do not decide it.
