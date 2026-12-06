import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PortfolioValidationError,
  PortfolioEntry,
  ProjectEntry,
  SkillEntry,
  ActivityEntry,
  JourneyStepEntry,
  ContactEntry,
  PortfolioCatalog,
  createDefaultPortfolioCatalog
} from '../lib/portfolio/index.mjs'

function makeValidProject(overrides = {}) {
  return new ProjectEntry({
    id: 'sample-project',
    sectionKey: 'projects',
    title: 'Sample Project',
    subtitle: 'Sample Subtitle',
    summary: 'Sample summary text',
    category: 'Web App',
    categoryBadge: '05 · Web App',
    highlights: ['Built modular architecture'],
    links: [{ label: 'Demo', href: 'https://example.com' }],
    tags: ['JavaScript', 'OOP'],
    order: 10,
    ...overrides
  })
}

test('createDefaultPortfolioCatalog populates all 6 sections and expected entry counts', () => {
  const catalog = createDefaultPortfolioCatalog()
  const sections = catalog.getSections()

  assert.equal(sections.length, 6)
  assert.deepEqual(
    sections.map(section => section.key),
    ['about', 'projects', 'skills', 'activities', 'journey', 'contact']
  )

  assert.equal(catalog.getSectionEntries('about').length, 0)
  assert.equal(catalog.getSectionEntries('projects').length, 4)
  assert.equal(catalog.getSectionEntries('skills').length, 21)
  assert.equal(catalog.getSectionEntries('activities').length, 3)
  assert.equal(catalog.getSectionEntries('journey').length, 4)
  assert.equal(catalog.getSectionEntries('contact').length, 3)

  assert.deepEqual(catalog.getSummaryStats(), {
    totalEntries: 35,
    sectionCount: 6,
    projectCount: 4,
    skillCount: 21,
    activityCount: 3,
    journeyCount: 4,
    contactCount: 3
  })
})

test('PortfolioEntry subclasses demonstrate polymorphism via toDisplayModel, getSearchableFields, and getSortWeight', () => {
  const catalog = createDefaultPortfolioCatalog()
  const lope = catalog.getEntry('lope')
  const moana = catalog.getEntry('moana')
  const pintos = catalog.getEntry('pintos')
  const sqld = catalog.getSectionEntries('skills').find(entry => entry.title === 'SQLD')
  const firstActivity = catalog.getSectionEntries('activities')[0]
  const firstJourney = catalog.getSectionEntries('journey')[0]
  const firstContact = catalog.getSectionEntries('contact')[0]

  assert.ok(lope instanceof ProjectEntry)
  assert.ok(sqld instanceof SkillEntry)
  assert.ok(firstActivity instanceof ActivityEntry)
  assert.ok(firstJourney instanceof JourneyStepEntry)
  assert.ok(firstContact instanceof ContactEntry)

  assert.equal(lope.toDisplayModel().kind, 'project')
  assert.equal(sqld.toDisplayModel().kind, 'skill')
  assert.equal(firstActivity.toDisplayModel().kind, 'activity')
  assert.equal(firstJourney.toDisplayModel().kind, 'journey')
  assert.equal(firstContact.toDisplayModel().kind, 'contact')

  assert.equal(lope.getSortWeight(), 100)
  assert.equal(moana.getSortWeight(), 10)
  assert.equal(pintos.getSortWeight(), 0)
  assert.equal(sqld.getSortWeight(), 0)
  assert.equal(firstActivity.getSortWeight(), 0)
  assert.equal(firstJourney.getSortWeight(), 0)
  assert.equal(firstContact.getSortWeight(), 0)

  const awardedWithLink = makeValidProject({ id: 'awarded-linked', awarded: true })
  assert.equal(awardedWithLink.getSortWeight(), 110)

  assert.ok(lope.getSearchableFields().some(field => field.includes('Wav2Vec2')))
  assert.ok(sqld.getSearchableFields().some(field => field.includes('certifications')))
  assert.ok(firstActivity.getSearchableFields().some(field => field.includes('홍보국장')))
  assert.ok(firstJourney.getSearchableFields().some(field => field.includes('Step 01')))
  assert.ok(firstContact.getSearchableFields().some(field => field.includes('github.com')))
})

test('PortfolioEntry normalizes tags, returns defensive copies, and matches tags/queries case-insensitively', () => {
  const entry = new PortfolioEntry({
    id: 'base-1',
    sectionKey: 'projects',
    title: 'OOP Portfolio',
    summary: 'Encapsulated domain model',
    tags: [' Python ', 'python', 'NLP', 'nlp'],
    order: 1
  })

  assert.deepEqual(entry.tags, ['Python', 'NLP'])
  const tagsCopy = entry.tags
  tagsCopy.push('Mutated')
  assert.deepEqual(entry.tags, ['Python', 'NLP'])

  assert.equal(entry.hasTag('PYTHON'), true)
  assert.equal(entry.hasTag('  nlp '), true)
  assert.equal(entry.hasTag(''), false)
  assert.equal(entry.hasTag(null), false)
  assert.equal(entry.matchesQuery('domain'), true)
  assert.equal(entry.matchesQuery('   '), true)
  assert.equal(entry.matchesQuery('nonexistent'), false)
})

test('Domain constructors reject missing, blank, or invalid fields and unsafe URLs with PortfolioValidationError', () => {
  assert.throws(
    () =>
      new PortfolioEntry({
        id: '   ',
        sectionKey: 'projects',
        title: 'Valid',
        summary: 'Valid'
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () =>
      new PortfolioEntry({
        id: 'ok',
        sectionKey: 'projects',
        title: '',
        summary: 'Valid'
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () =>
      new PortfolioEntry({
        id: 'ok',
        sectionKey: 'projects',
        title: 'Valid',
        summary: 'Valid',
        tags: ['Python', '   ']
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () =>
      new PortfolioEntry({
        id: 'ok',
        sectionKey: 'projects',
        title: 'Valid',
        summary: 'Valid',
        order: -1
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () => makeValidProject({ highlights: [] }),
    error => error instanceof PortfolioValidationError
  )

  for (const badHref of ['javascript:alert(1)', 'https://', 'ftp://example.com', 'not-a-url']) {
    assert.throws(
      () => makeValidProject({ links: [{ label: 'Bad Link', href: badHref }] }),
      error => error instanceof PortfolioValidationError && error.code === 'INVALID_URL'
    )
  }

  assert.throws(
    () =>
      new SkillEntry({
        id: 'bad-skill',
        title: 'Rust',
        group: 'systems'
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () =>
      new SkillEntry({
        id: 'bad-cert',
        title: 'CKA',
        group: 'certifications',
        badge: 'Cloud',
        detail: '   '
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () =>
      new SkillEntry({
        id: 'bad-icon',
        title: 'Python',
        group: 'languages',
        icons: [{ src: '', alt: 'Python' }]
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () =>
      new ActivityEntry({
        id: 'bad-activity',
        title: 'Club',
        summary: 'Member',
        highlights: [],
        narrative: '   '
      }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () =>
      new JourneyStepEntry({
        id: 'bad-journey',
        title: 'Step',
        summary: 'Summary',
        stepLabel: 'Step 05',
        heading: '',
        description: 'Details'
      }),
    error => error instanceof PortfolioValidationError
  )

  for (const badContactHref of ['javascript:alert(1)', 'https://', 'mailto:   ']) {
    assert.throws(
      () =>
        new ContactEntry({
          id: 'bad-contact',
          title: 'Email',
          summary: 'Contact',
          handle: '@user',
          href: badContactHref,
          iconKey: 'mail'
        }),
      error => error instanceof PortfolioValidationError && error.code === 'INVALID_URL'
    )
  }

  const validMailto = new ContactEntry({
    id: 'good-email',
    title: 'Email',
    summary: 'Direct mail',
    handle: 'kyw6711@hufs.ac.kr',
    href: 'mailto:kyw6711@hufs.ac.kr',
    iconKey: 'mail',
    external: false
  })
  assert.equal(validMailto.toDisplayModel().href, 'mailto:kyw6711@hufs.ac.kr')
})

test('PortfolioCatalog preserves existing entries on invalid addEntry, duplicate ID, unknown section, and atomic addEntries rollback', () => {
  const catalog = createDefaultPortfolioCatalog()
  const initialEntries = catalog.getAllEntries()
  const initialCount = initialEntries.length

  assert.throws(
    () => catalog.addEntry({ id: 'plain-object' }),
    error => error instanceof PortfolioValidationError
  )

  assert.throws(
    () => catalog.addEntry(makeValidProject({ id: 'lope' })),
    error => error instanceof PortfolioValidationError && error.code === 'DUPLICATE_ID'
  )

  assert.throws(
    () => catalog.addEntry(makeValidProject({ id: 'new-award', sectionKey: 'awards' })),
    error => error instanceof PortfolioValidationError && error.code === 'UNKNOWN_SECTION'
  )

  assert.equal(catalog.getAllEntries().length, initialCount)

  const batchValidEntry = makeValidProject({ id: 'batch-valid-1' })
  const batchInvalidEntry = makeValidProject({ id: 'lope' })

  assert.throws(
    () => catalog.addEntries([batchValidEntry, batchInvalidEntry]),
    error => error instanceof PortfolioValidationError && error.code === 'DUPLICATE_ID'
  )

  assert.equal(catalog.getEntry('batch-valid-1'), null)
  assert.equal(catalog.getAllEntries().length, initialCount)

  const internalDupA = makeValidProject({ id: 'dup-internal' })
  const internalDupB = makeValidProject({ id: 'dup-internal', title: 'Second' })
  assert.throws(
    () => catalog.addEntries([internalDupA, internalDupB]),
    error => error instanceof PortfolioValidationError && error.code === 'DUPLICATE_ID'
  )
  assert.equal(catalog.getEntry('dup-internal'), null)
  assert.equal(catalog.getAllEntries().length, initialCount)

  assert.throws(
    () => catalog.getSectionEntries('awards'),
    error => error instanceof PortfolioValidationError && error.code === 'UNKNOWN_SECTION'
  )

  assert.throws(
    () => catalog.registerSection({ key: 'projects', step: '08', title: 'Dup', order: 8 }),
    error => error instanceof PortfolioValidationError
  )
  assert.equal(catalog.getSections().length, 6)
})

test('PortfolioCatalog aggregates unique tags and categories cleanly', () => {
  const catalog = createDefaultPortfolioCatalog()
  const projectTags = catalog.getAllTags('projects')
  const categories = catalog.getAllCategories('projects')

  assert.ok(projectTags.includes('Python'))
  assert.ok(projectTags.includes('Wav2Vec2'))
  assert.equal(new Set(projectTags.map(tag => tag.toLowerCase())).size, projectTags.length)

  assert.deepEqual(categories, [
    'Speech AI & NLP',
    'Full-Stack Web App',
    'Systems Programming',
    'Web Programming'
  ])
})
