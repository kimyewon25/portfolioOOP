import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ProjectEntry,
  FilterCriteria,
  PortfolioQueryService,
  PortfolioUIStateManager,
  PROFILE_META,
  HERO_PILLARS,
  ABOUT_INTERESTS,
  COURSEWORK,
  createDefaultPortfolioCatalog
} from '../lib/portfolio/index.mjs'

test('Extensibility: registering a new section and adding a new ProjectEntry works with QueryService and UIStateManager', () => {
  const catalog = createDefaultPortfolioCatalog()
  catalog.registerSection({
    key: 'awards',
    step: '08 · AWARDS',
    title: 'Honors & Awards',
    order: 8
  })

  const awardProject = new ProjectEntry({
    id: 'lingua-texpo-2025',
    sectionKey: 'awards',
    title: 'HUFS Lingua Texpo Grand Prize',
    subtitle: 'Innovation Track Award Winning Entry',
    summary: 'Awarded grand prize for automated pronunciation assessment.',
    category: 'Competition',
    categoryBadge: 'Grand Prize',
    highlights: ['Won 1st place in Innovation Track'],
    tags: ['Speech AI', 'Award'],
    order: 1,
    awarded: true
  })

  catalog.addEntry(awardProject)

  const queryService = new PortfolioQueryService(catalog)
  const uiState = new PortfolioUIStateManager(catalog)

  assert.equal(catalog.hasSection('awards'), true)
  assert.equal(uiState.isSectionExpanded('awards'), true)

  uiState.toggleSection('awards')
  uiState.toggleEntryDetail('awards', 'lingua-texpo-2025')
  assert.equal(uiState.isSectionExpanded('awards'), false)
  assert.equal(uiState.isEntryDetailExpanded('awards', 'lingua-texpo-2025'), true)

  const queryResult = queryService.querySection(
    'awards',
    new FilterCriteria().withKeyword('Innovation').toggleTag('Award')
  )
  assert.equal(queryResult.matchedCount, 1)
  assert.equal(queryResult.items[0].id, 'lingua-texpo-2025')
})

test('Regression: default catalog preserves all baseline projects, skills, certifications, activities, journey steps, and contacts', () => {
  const catalog = createDefaultPortfolioCatalog()

  const projects = catalog.getSectionEntries('projects').map(entry => entry.toDisplayModel())
  assert.deepEqual(
    projects.map(project => ({
      id: project.id,
      category: project.category
    })),
    [
      { id: 'lope', category: 'Speech AI & NLP' },
      { id: 'moana', category: 'Full-Stack Web App' },
      { id: 'pintos', category: 'Systems Programming' },
      { id: 'mischief', category: 'Web Programming' }
    ]
  )

  const lope = projects.find(project => project.id === 'lope')
  assert.ok(lope.title.includes('LOPE'))
  assert.equal(lope.awarded, true)

  const moana = projects.find(project => project.id === 'moana')
  assert.deepEqual(
    moana.links.map(link => link.href),
    [
      'https://youtube-pan-web-gray.vercel.app',
      'https://youtube-pan-api.onrender.com'
    ]
  )

  const skills = catalog.getSectionEntries('skills').map(entry => entry.toDisplayModel())
  assert.equal(skills.filter(skill => skill.group === 'languages').length, 6)
  assert.equal(skills.filter(skill => skill.group === 'frameworks').length, 7)
  assert.equal(skills.filter(skill => skill.group === 'ai').length, 5)

  const certifications = skills.filter(skill => skill.group === 'certifications')
  assert.deepEqual(
    certifications.map(cert => cert.title),
    ['SQLD', '네트워크관리사 2급', 'TOEIC 945']
  )

  for (const skill of skills) {
    for (const icon of skill.icons) {
      assert.equal(icon.src.startsWith('/icons/'), true)
    }
  }

  const activities = catalog.getSectionEntries('activities').map(entry => entry.toDisplayModel())
  assert.equal(activities.length, 3)
  assert.ok(activities.some(activity => activity.title.includes('홍보국장')))
  assert.ok(activities.some(activity => activity.title.includes('APPLES')))
  assert.ok(activities.some(activity => activity.title.includes('Beyond Technology')))

  const journey = catalog.getSectionEntries('journey').map(entry => entry.toDisplayModel())
  assert.deepEqual(
    journey.map(step => step.stepLabel),
    ['Step 01', 'Step 02', 'Step 03', 'Step 04']
  )

  const contacts = catalog.getSectionEntries('contact').map(entry => entry.toDisplayModel())
  assert.deepEqual(
    contacts.map(contact => ({ handle: contact.handle, href: contact.href })),
    [
      { handle: '@kimyewon25', href: 'https://github.com/kimyewon25' },
      { handle: 'kyw6711@hufs.ac.kr', href: 'mailto:kyw6711@hufs.ac.kr' },
      { handle: '@ye.onia', href: 'https://www.instagram.com/ye.onia' }
    ]
  )

  assert.ok(PROFILE_META && typeof PROFILE_META === 'object')
  assert.equal(HERO_PILLARS.length, 3)
  assert.equal(ABOUT_INTERESTS.length, 4)
  assert.equal(COURSEWORK.length, 6)
})
