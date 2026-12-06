import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PortfolioValidationError,
  ALLOWED_SORT_MODES,
  FilterCriteria,
  PortfolioQueryService,
  SectionViewState,
  PortfolioUIStateManager,
  createDefaultPortfolioCatalog
} from '../lib/portfolio/index.mjs'

test('FilterCriteria is immutable, validates inputs, and round-trips JSON safely', () => {
  assert.deepEqual(ALLOWED_SORT_MODES, [
    'default',
    'title-asc',
    'title-desc',
    'highlight-first'
  ])

  const initial = new FilterCriteria()
  assert.equal(initial.isDefault(), true)
  assert.equal(initial.keyword, '')
  assert.deepEqual(initial.selectedTags, [])
  assert.equal(initial.category, 'all')
  assert.equal(initial.sortBy, 'default')

  const filtered = initial
    .withKeyword('Wav2Vec2')
    .toggleTag('Python')
    .toggleTag('CTC')
    .withCategory('Speech AI & NLP')
    .withSortBy('title-asc')

  assert.equal(initial.isDefault(), true)
  assert.equal(filtered.isDefault(), false)
  assert.deepEqual(filtered.selectedTags, ['Python', 'CTC'])

  const untagged = filtered.toggleTag('python')
  assert.deepEqual(untagged.selectedTags, ['CTC'])

  const cleared = filtered.clear()
  assert.equal(cleared.isDefault(), true)

  const roundTripped = FilterCriteria.fromJSON(filtered.toJSON())
  assert.deepEqual(roundTripped.toJSON(), filtered.toJSON())

  assert.throws(
    () => initial.withSortBy('invalid-sort'),
    error => error instanceof PortfolioValidationError
  )
  assert.throws(
    () => initial.toggleTag('   '),
    error => error instanceof PortfolioValidationError
  )
  assert.throws(
    () => new FilterCriteria({ category: '  ' }),
    error => error instanceof PortfolioValidationError
  )
  assert.throws(
    () => FilterCriteria.fromJSON(null),
    error => error instanceof PortfolioValidationError
  )
  assert.throws(
    () => FilterCriteria.fromJSON({ sortBy: 'bad-sort' }),
    error => error instanceof PortfolioValidationError
  )
  assert.throws(
    () => FilterCriteria.fromJSON({ selectedTags: 'Python' }),
    error => error instanceof PortfolioValidationError
  )
})

test('PortfolioQueryService filters by keyword, multi-tag AND, category, and sorts deterministically', () => {
  const catalog = createDefaultPortfolioCatalog()
  const queryService = new PortfolioQueryService(catalog)

  const defaultResult = queryService.querySection('projects')
  assert.equal(defaultResult.totalCount, 4)
  assert.equal(defaultResult.matchedCount, 4)
  assert.equal(defaultResult.isFiltered, false)
  assert.deepEqual(
    defaultResult.items.map(item => item.id),
    ['lope', 'moana', 'pintos', 'mischief']
  )

  const wavResult = queryService.querySection(
    'projects',
    new FilterCriteria().withKeyword('Wav2Vec2')
  )
  assert.equal(wavResult.matchedCount, 1)
  assert.equal(wavResult.isFiltered, true)
  assert.deepEqual(
    wavResult.items.map(item => item.id),
    ['lope']
  )

  const pythonResult = queryService.querySection(
    'projects',
    new FilterCriteria().toggleTag('Python')
  )
  assert.deepEqual(
    pythonResult.items.map(item => item.id),
    ['lope', 'moana']
  )

  const multiTagResult = queryService.querySection(
    'projects',
    new FilterCriteria().toggleTag('Python').toggleTag('FastAPI')
  )
  assert.deepEqual(
    multiTagResult.items.map(item => item.id),
    ['moana']
  )

  const categoryResult = queryService.querySection(
    'projects',
    new FilterCriteria().withCategory('speech ai & nlp')
  )
  assert.deepEqual(
    categoryResult.items.map(item => item.id),
    ['lope']
  )

  const ascResult = queryService.querySection(
    'projects',
    new FilterCriteria().withSortBy('title-asc')
  )
  assert.deepEqual(
    ascResult.items.map(item => item.id),
    ['lope', 'mischief', 'moana', 'pintos']
  )

  const descResult = queryService.querySection(
    'projects',
    new FilterCriteria().withSortBy('title-desc')
  )
  assert.deepEqual(
    descResult.items.map(item => item.id),
    ['pintos', 'moana', 'mischief', 'lope']
  )

  const highlightResult = queryService.querySection(
    'projects',
    new FilterCriteria().withSortBy('highlight-first')
  )
  assert.deepEqual(
    highlightResult.items.map(item => item.id),
    ['lope', 'moana', 'pintos', 'mischief']
  )
})

test('PortfolioQueryService handles unknown tags and unmatched keywords safely without throwing', () => {
  const catalog = createDefaultPortfolioCatalog()
  const queryService = new PortfolioQueryService(catalog)

  const unknownTagResult = queryService.querySection(
    'projects',
    new FilterCriteria().toggleTag('Rust')
  )
  assert.equal(unknownTagResult.totalCount, 4)
  assert.equal(unknownTagResult.matchedCount, 0)
  assert.deepEqual(unknownTagResult.items, [])
  assert.equal(unknownTagResult.isFiltered, true)

  const unmatchedKeywordResult = queryService.querySection(
    'projects',
    new FilterCriteria().withKeyword('zzzz')
  )
  assert.equal(unmatchedKeywordResult.totalCount, 4)
  assert.equal(unmatchedKeywordResult.matchedCount, 0)
  assert.deepEqual(unmatchedKeywordResult.items, [])

  assert.throws(
    () => new PortfolioQueryService({}),
    error => error instanceof PortfolioValidationError
  )
  assert.throws(
    () => queryService.querySection('awards'),
    error => error instanceof PortfolioValidationError && error.code === 'UNKNOWN_SECTION'
  )
})

test('PortfolioUIStateManager isolates section/detail states and rejects unknown sections or mismatched entries', () => {
  const catalog = createDefaultPortfolioCatalog()
  const manager = new PortfolioUIStateManager(catalog)

  manager.toggleSection('projects')
  manager.toggleEntryDetail('projects', 'lope')

  assert.equal(manager.isSectionExpanded('projects'), false)
  assert.equal(manager.isEntryDetailExpanded('projects', 'lope'), true)
  assert.equal(manager.isEntryDetailExpanded('projects', 'moana'), false)

  for (const untouchedSection of ['about', 'skills', 'activities', 'journey', 'contact']) {
    assert.equal(manager.isSectionExpanded(untouchedSection), true)
  }

  assert.throws(
    () => manager.toggleSection('awards'),
    error => error instanceof PortfolioValidationError && error.code === 'UNKNOWN_SECTION'
  )
  assert.throws(
    () => manager.setSectionExpanded('awards', false),
    error => error instanceof PortfolioValidationError && error.code === 'UNKNOWN_SECTION'
  )
  assert.throws(
    () => manager.isSectionExpanded('awards'),
    error => error instanceof PortfolioValidationError && error.code === 'UNKNOWN_SECTION'
  )
  assert.throws(
    () => manager.toggleEntryDetail('projects', 'nonexistent'),
    error => error instanceof PortfolioValidationError
  )
  assert.throws(
    () => manager.toggleEntryDetail('skills', 'lope'),
    error => error instanceof PortfolioValidationError
  )

  assert.equal(manager.isSectionExpanded('projects'), false)
  assert.equal(manager.isEntryDetailExpanded('projects', 'lope'), true)
  assert.equal(manager.isSectionExpanded('skills'), true)
})

test('PortfolioUIStateManager preserves valid criteria on invalid updates and isolates clone() instances', () => {
  const catalog = createDefaultPortfolioCatalog()
  const manager = new PortfolioUIStateManager(catalog)

  const validUpdate = manager.tryUpdateCriteria(criteria =>
    criteria.withKeyword('Moana').withSortBy('title-asc')
  )
  assert.equal(validUpdate.ok, true)
  assert.equal(manager.getCriteria().keyword, 'Moana')
  assert.equal(manager.getCriteria().sortBy, 'title-asc')

  const invalidUpdate = manager.tryUpdateCriteria(criteria => criteria.withSortBy('invalid-sort'))
  assert.equal(invalidUpdate.ok, false)
  assert.ok(invalidUpdate.error instanceof PortfolioValidationError)
  assert.equal(manager.getCriteria().keyword, 'Moana')
  assert.equal(manager.getCriteria().sortBy, 'title-asc')

  assert.throws(
    () => manager.updateCriteria(criteria => criteria.withCategory('   ')),
    error => error instanceof PortfolioValidationError
  )
  assert.equal(manager.getCriteria().keyword, 'Moana')

  const cloned = manager.clone()
  cloned.toggleSection('skills')
  cloned.toggleEntryDetail('projects', 'moana')
  cloned.updateCriteria(criteria => criteria.withKeyword('Pintos'))

  assert.equal(manager.isSectionExpanded('skills'), true)
  assert.equal(manager.isEntryDetailExpanded('projects', 'moana'), false)
  assert.equal(manager.getCriteria().keyword, 'Moana')

  assert.equal(cloned.isSectionExpanded('skills'), false)
  assert.equal(cloned.isEntryDetailExpanded('projects', 'moana'), true)
  assert.equal(cloned.getCriteria().keyword, 'Pintos')
})

test('PortfolioUIStateManager hydrates valid snapshots, falls back safely on corrupted JSON, and resets filters without altering collapse states', () => {
  const catalog = createDefaultPortfolioCatalog()
  const queryService = new PortfolioQueryService(catalog)
  const manager = new PortfolioUIStateManager(catalog)

  manager.toggleSection('projects')
  manager.toggleEntryDetail('projects', 'lope')
  manager.updateCriteria(criteria =>
    criteria.withKeyword('Wav2Vec2').toggleTag('Python').withSortBy('title-desc')
  )

  const snapshotJson = JSON.stringify(manager.snapshot())
  const restored = PortfolioUIStateManager.hydrate(catalog, snapshotJson)

  assert.equal(restored.isSectionExpanded('projects'), false)
  assert.equal(restored.isSectionExpanded('skills'), true)
  assert.equal(restored.isEntryDetailExpanded('projects', 'lope'), true)
  assert.equal(restored.getCriteria().keyword, 'Wav2Vec2')
  assert.deepEqual(restored.getCriteria().selectedTags, ['Python'])
  assert.equal(restored.getCriteria().sortBy, 'title-desc')

  restored.resetFilters()
  assert.equal(restored.getCriteria().isDefault(), true)
  assert.equal(restored.isSectionExpanded('projects'), false)
  assert.equal(restored.isEntryDetailExpanded('projects', 'lope'), true)

  const resetQuery = queryService.querySection('projects', restored.getCriteria())
  assert.equal(resetQuery.matchedCount, 4)
  assert.deepEqual(
    resetQuery.items.map(item => item.id),
    ['lope', 'moana', 'pintos', 'mischief']
  )

  for (const corrupted of [
    '{not-valid-json',
    null,
    12345,
    JSON.stringify({
      sections: { unknownSection: { expanded: false }, projects: { expanded: false, expandedDetailIds: ['invalid-id', 'lope'] } },
      criteria: { sortBy: 'invalid-sort' }
    })
  ]) {
    const safeManager = PortfolioUIStateManager.hydrate(catalog, corrupted)
    assert.equal(safeManager.isSectionExpanded('about'), true)
    assert.equal(safeManager.isSectionExpanded('skills'), true)
    assert.equal(safeManager.getCriteria().isDefault(), true)
  }

  const sectionView = new SectionViewState({ sectionKey: 'projects' })
  sectionView.setDetailExpanded('lope', true)
  assert.equal(sectionView.isDetailExpanded('lope'), true)
  sectionView.toggleDetail('lope')
  assert.equal(sectionView.isDetailExpanded('lope'), false)
})
