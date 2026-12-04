import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ebp from '../ebp-curriculum.js';
import routes from '../library-routes.js';
import { buildPublicSite } from './build-public-site.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const fixtureCatalog = JSON.parse(readFileSync(join(root, 'e2e/fixtures/public-catalog.json'), 'utf8'));

const ALL_24_IDS = [
  'evidence-pico-questions',
  'evidence-study-designs',
  'evidence-gait-timing',
  'evidence-measurement-scales',
  'evidence-reliability-agreement',
  'evidence-validity',
  'evidence-cohort-descriptives',
  'evidence-normal-scores',
  'evidence-correlation',
  'evidence-sampling-confidence',
  'evidence-hypotheses-power',
  'evidence-group-comparison',
  'evidence-anova',
  'evidence-chi-square',
  'evidence-odds-association',
  'evidence-allocation-bias',
  'evidence-critical-appraisal',
  'evidence-meta-analysis',
  'evidence-sensitivity-specificity',
  'evidence-diagnostic-results',
  'evidence-test-clusters',
  'evidence-test-decisions',
  'evidence-treatment-effects',
  'evidence-meaningful-change',
];

function makeEvidenceActivity(id, overrides = {}) {
  return {
    id,
    nativeId: id,
    title: `Live Title for ${id}`,
    regionId: 'whole-body',
    region: 'Whole body',
    regionScope: 'nonregional',
    topicId: 'measurement-evidence',
    topic: 'Measurement & evidence',
    type: 'Interactive lab',
    context: 'Evidence Lab',
    minutes: 0,
    level: 'BETA · measurement practice',
    media: 'anatomy',
    symbol: 'layers',
    desc: `Live description for ${id}`,
    outcome: `Live outcome for ${id}`,
    source: 'simLAB fixture',
    launch: { kind: 'evidence' },
    url: `https://lab.devpt.app/teaching/?activity=${id}`,
    ...overrides,
  };
}

test('ebp-curriculum maps all 24 canonical IDs across the 5 APTA EBP SIG steps with no duplicates', () => {
  assert.equal(ebp.MAPPED_IDS.length, 24);
  assert.equal(new Set(ebp.MAPPED_IDS).size, 24);
  assert.deepEqual([...ebp.MAPPED_IDS].sort(), [...ALL_24_IDS].sort());

  const activities = ALL_24_IDS.map(id => makeEvidenceActivity(id));
  const plan = ebp.buildCurriculum(activities);
  assert.equal(plan.totalCount, 24);
  assert.equal(plan.additional.count, 0);
  assert.deepEqual(
    plan.steps.map(step => [step.step, step.id, step.count]),
    [
      [1, 'ask', 1],
      [2, 'acquire', 1],
      [3, 'appraise', 16],
      [4, 'apply', 5],
      [5, 'assess', 1],
    ]
  );

  const appraise = plan.steps.find(step => step.id === 'appraise');
  assert.deepEqual(
    appraise.groups.map(group => [group.id, group.count]),
    [
      ['measurement-quality', 4],
      ['describing-testing-data', 9],
      ['bias-synthesis', 3],
    ]
  );
});

test('unknown future measurement-evidence or evidence-kind items land in Additional EBP labs and aliases/non-evidence stay out', () => {
  const activities = [
    makeEvidenceActivity('evidence-pico-questions'),
    makeEvidenceActivity('evidence-pico-old-alias', { aliasOf: 'evidence-pico-questions' }),
    makeEvidenceActivity('evidence-future-network-meta'),
    makeEvidenceActivity('evidence-future-by-kind', { topicId: 'special-tests', launch: { kind: 'evidence' } }),
    {
      ...makeEvidenceActivity('anatomy-hip'),
      topicId: 'anatomy',
      topic: 'Anatomy',
      launch: { kind: 'joint' },
    },
    {
      ...makeEvidenceActivity('posture-angle-quiz'),
      topicId: 'posture',
      topicIds: ['posture', 'range-of-motion', 'measurement-evidence'],
      topic: 'Posture',
      launch: { kind: 'posture' },
    },
  ];
  const plan = ebp.buildCurriculum(activities);
  assert.equal(plan.totalCount, 3);
  assert.equal(plan.steps[0].count, 1);
  assert.equal(plan.additional.count, 2);
  assert.deepEqual(
    plan.additional.items.map(item => item.id),
    ['evidence-future-network-meta', 'evidence-future-by-kind']
  );
});

test('zero-drift public export renders live titles on /ebp/ in the library page layout, includes future labs, and wires routes & sitemaps', () => {
  assert.equal(routes.href('ebp'), '/ebp/');
  assert.equal(routes.fromPath('/ebp/'), 'ebp');

  const output = mkdtempSync(join(tmpdir(), 'devpt-ebp-test-'));
  const customCatalog = {
    ...fixtureCatalog,
    activities: [
      ...fixtureCatalog.activities.filter(item => item.topicId !== 'measurement-evidence'),
      ...ALL_24_IDS.map(id => makeEvidenceActivity(id, {
        title: `Dynamic Title · ${id}`,
        desc: `Dynamic Desc · ${id}`,
        outcome: `Dynamic Outcome · ${id}`,
      })),
      makeEvidenceActivity('evidence-future-bayesian', {
        title: 'Dynamic Future · Bayesian updating',
        desc: 'Dynamic Desc · future bayesian',
        outcome: 'Dynamic Outcome · future bayesian',
      }),
    ],
  };

  try {
    buildPublicSite({ catalog: customCatalog, output });
    const html = readFileSync(join(output, 'ebp/index.html'), 'utf8');
    assert.match(html, /<link rel="canonical" href="https:\/\/devpt\.app\/ebp\/"/);
    assert.match(html, /DevPT Evidence-Based Practice Module/);
    assert.match(html, /25 resources · 5 steps/);
    // Same shell and building blocks as the topic and region pages, so the module cannot drift from them.
    assert.match(html, /class="emr-shell"/);
    assert.match(html, /class="sb-item active" href="\/ebp\/" aria-current="page"/);
    assert.match(html, /class="page-band"/);
    assert.match(html, /data-filter-page/);
    assert.match(html, /class="ref-jump"/);
    assert.equal((html.match(/class="ref-section"/g) || []).length, 6);
    assert.doesNotMatch(html, /ebp-(card|hero|pill)/);
    for (const id of ALL_24_IDS) {
      assert.ok(html.includes(`Dynamic Title · ${id}`), `missing live title for ${id}`);
      assert.ok(html.includes(`href="/resources/${id}/"`), `missing canonical launch href for ${id}`);
    }
    assert.match(html, /Additional EBP labs/);
    assert.match(html, /Dynamic Future · Bayesian updating/);
    assert.match(html, /href="\/resources\/evidence-future-bayesian\/"/);
    // The prototype is a standard library row that links out, not an embedded frame with its own styling.
    assert.match(html, /id="ebp-stage-prototype"[\s\S]*?data-ws-id="ebp-stage"[\s\S]*?href="\/ebp-stage-prototype\.html"/);
    assert.doesNotMatch(html, /<iframe[^>]+ebp-stage-prototype|ebp-prototype-band/);
    const protoHtml = readFileSync(join(output, 'ebp-stage-prototype.html'), 'utf8');
    assert.match(protoHtml, /<meta name="robots" content="noindex"/);
    assert.doesNotMatch(protoHtml, /activity-rail|rail-item/, 'no placeholder app rail with dead Classes/Patients/Progress items');
    // Accessibility: motion can be paused and starts paused for reduced motion, the tabs take arrow keys,
    // the canvas has a live text description, and closed controls cannot take focus.
    assert.match(protoHtml, /matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
    assert.match(protoHtml, /id="motionBtn"[^>]*aria-pressed=/);
    assert.match(protoHtml, /e\.key === 'ArrowRight'[\s\S]*?e\.key === 'Home'/);
    assert.match(protoHtml, /<canvas id="stageCanvas" role="img"[^>]*aria-describedby="stageSummary"/);
    assert.match(protoHtml, /<p id="stageSummary" class="sr-only" aria-live="polite">/);
    assert.match(protoHtml, /id="labControls"[^>]*\binert\b/);
    assert.doesNotMatch(protoHtml, /#0b1222|rgba\(15, 23, 42/, 'stage uses the DevPT green-black, not the old navy slate');
    assert.match(protoHtml, /Sample record #\$\{String\(i \+ 1\)\.padStart\(3, '0'\)\} \(fictional\)/);
    for (const id of ['dxPrev', 'dxSens', 'dxSpec']) assert.match(protoHtml, new RegExp(`id="${id}" type="range" min="0" max="100"`));
    assert.match(protoHtml, /PICO Literature Funnel/);
    assert.match(protoHtml, /Trial Bias &amp; MCID/);
    assert.match(protoHtml, /Diagnostic River/);
    // The module is filed inside the library: the sidebar on every shell page, the home quick start
    // and the topic page that shelves its labs all link to it.
    const topicHtml = readFileSync(join(output, 'topics/measurement-evidence/index.html'), 'utf8');
    assert.match(topicHtml, /data-ws-id="ebp"[\s\S]*?href="\/ebp\/"/);
    assert.match(topicHtml, /class="sb-item" href="\/ebp\/"/);
    const homeHtml = readFileSync(join(output, 'index.html'), 'utf8');
    assert.match(homeHtml, /class="quick-start"[\s\S]*?href="\/ebp\/"/);
    assert.match(readFileSync(join(output, 'sitemap.xml'), 'utf8'), /https:\/\/devpt\.app\/ebp\//);
    assert.match(readFileSync(join(output, 'sitemap.html'), 'utf8'), /href="\/ebp\/"/);
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
