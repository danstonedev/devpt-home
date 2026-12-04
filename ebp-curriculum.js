'use strict';
/* Shared by the browser and static export.
 * Defines only the APTA Academy of Physical Therapy Research (EBP SIG)
 * 5-step curriculum mapping by canonical resource ID.
 * Lab titles, descriptions, outcomes and launch URLs always come live from
 * the published reference catalog so /ebp/ never drifts from simLAB. */
(function () {
  const STEPS = Object.freeze([
    Object.freeze({
      id: 'ask',
      step: 1,
      label: 'Ask',
      subtitle: 'Formulate searchable clinical questions',
      capte: 'CAPTE 7D11 · 7D9',
      ids: Object.freeze(['evidence-pico-questions']),
    }),
    Object.freeze({
      id: 'acquire',
      step: 2,
      label: 'Acquire',
      subtitle: 'Match clinical questions to study designs & evidence hierarchies',
      capte: 'CAPTE 7D9 · 7D11',
      ids: Object.freeze(['evidence-study-designs']),
    }),
    Object.freeze({
      id: 'appraise',
      step: 3,
      label: 'Appraise',
      subtitle: 'Evaluate measurement quality, bias, statistics & pooled evidence',
      capte: 'CAPTE 7D9 · 7D11',
      groups: Object.freeze([
        Object.freeze({
          id: 'measurement-quality',
          label: 'Measurement quality',
          ids: Object.freeze([
            'evidence-gait-timing',
            'evidence-measurement-scales',
            'evidence-reliability-agreement',
            'evidence-validity',
          ]),
        }),
        Object.freeze({
          id: 'describing-testing-data',
          label: 'Describing & testing data',
          ids: Object.freeze([
            'evidence-cohort-descriptives',
            'evidence-normal-scores',
            'evidence-correlation',
            'evidence-sampling-confidence',
            'evidence-hypotheses-power',
            'evidence-group-comparison',
            'evidence-anova',
            'evidence-chi-square',
            'evidence-odds-association',
          ]),
        }),
        Object.freeze({
          id: 'bias-synthesis',
          label: 'Bias & synthesis',
          ids: Object.freeze([
            'evidence-allocation-bias',
            'evidence-critical-appraisal',
            'evidence-meta-analysis',
          ]),
        }),
      ]),
    }),
    Object.freeze({
      id: 'apply',
      step: 4,
      label: 'Apply',
      subtitle: 'Translate diagnostic accuracy & treatment effects to individual patients',
      capte: 'CAPTE 7D11 · 7D22',
      ids: Object.freeze([
        'evidence-sensitivity-specificity',
        'evidence-diagnostic-results',
        'evidence-test-clusters',
        'evidence-test-decisions',
        'evidence-treatment-effects',
      ]),
    }),
    Object.freeze({
      id: 'assess',
      step: 5,
      label: 'Assess',
      subtitle: 'Judge whether patient change is real & clinically meaningful',
      capte: 'CAPTE 7D11 · 7D31',
      ids: Object.freeze(['evidence-meaningful-change']),
    }),
  ]);

  const MAPPED_IDS = Object.freeze(
    STEPS.flatMap(step => (step.groups ? step.groups.flatMap(group => group.ids) : step.ids))
  );

  function isEvidenceActivity(item) {
    if (!item || typeof item !== 'object' || typeof item.id !== 'string') return false;
    return item.topicId === 'measurement-evidence' || item.launch?.kind === 'evidence';
  }

  function buildCurriculum(activities) {
    const source = Array.isArray(activities) ? activities : [];
    const allById = new Map();
    for (const item of source) {
      if (item && typeof item.id === 'string' && !allById.has(item.id)) allById.set(item.id, item);
    }
    const evidenceById = new Map();
    const evidenceList = [];
    for (const item of source) {
      if (!isEvidenceActivity(item)) continue;
      if (item.aliasOf && allById.has(item.aliasOf)) continue;
      if (evidenceById.has(item.id)) continue;
      evidenceById.set(item.id, item);
      evidenceList.push(item);
    }
    const placed = new Set();
    const resolveIds = ids => {
      const items = [];
      for (const id of ids) {
        const asset = evidenceById.get(id);
        if (asset && !placed.has(id)) {
          placed.add(id);
          items.push(asset);
        }
      }
      return items;
    };
    const steps = STEPS.map(step => {
      if (step.groups) {
        const groups = step.groups.map(group => {
          const items = resolveIds(group.ids);
          return { id: group.id, label: group.label, expectedIds: group.ids, items, count: items.length };
        });
        const items = groups.flatMap(group => group.items);
        return {
          id: step.id,
          step: step.step,
          label: step.label,
          subtitle: step.subtitle,
          capte: step.capte,
          groups,
          items,
          count: items.length,
        };
      }
      const items = resolveIds(step.ids);
      return {
        id: step.id,
        step: step.step,
        label: step.label,
        subtitle: step.subtitle,
        capte: step.capte,
        groups: null,
        items,
        count: items.length,
      };
    });
    const additionalItems = evidenceList.filter(item => !placed.has(item.id));
    const additional = {
      id: 'additional',
      label: 'Additional EBP labs',
      subtitle: 'Newly published Evidence Labs from the live DevPT catalog',
      items: additionalItems,
      count: additionalItems.length,
    };
    return {
      totalCount: evidenceList.length,
      steps,
      additional,
      mappedIds: MAPPED_IDS,
    };
  }

  const api = Object.freeze({ STEPS, MAPPED_IDS, isEvidenceActivity, buildCurriculum });
  if (typeof module !== 'undefined') module.exports = api;
  if (typeof window !== 'undefined') window.DEVPT_EBP_CURRICULUM = api;
})();
