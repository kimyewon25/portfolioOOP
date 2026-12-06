import {
  ActivityEntry,
  ContactEntry,
  JourneyStepEntry,
  PortfolioEntry,
  PortfolioValidationError,
  ProjectEntry,
  SkillEntry
} from './PortfolioEntry.mjs'

export const DEFAULT_SECTIONS = Object.freeze([
  Object.freeze({ key: 'about', step: '02 · ABOUT', title: 'Who I Am', order: 1 }),
  Object.freeze({
    key: 'projects',
    step: '03 · PROJECTS',
    title: "What I've Built",
    order: 2
  }),
  Object.freeze({
    key: 'skills',
    step: '04 · SKILLS',
    title: 'Technical Skills',
    order: 3
  }),
  Object.freeze({
    key: 'activities',
    step: '05 · ACTIVITIES',
    title: 'Beyond Coding & Leadership',
    order: 4
  }),
  Object.freeze({
    key: 'journey',
    step: '06 · JOURNEY',
    title: 'My Growth',
    order: 5
  }),
  Object.freeze({
    key: 'contact',
    step: '07 · CONTACT',
    title: "Let's Connect",
    order: 6
  })
])

function requireSectionString(value, field) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new PortfolioValidationError(
      `Section field "${field}" must be a non-empty string.`,
      { code: 'INVALID_FIELD', field }
    )
  }
  return value.trim()
}

export class PortfolioCatalog {
  #entries = []
  #entriesById = new Map()
  #sections = new Map()

  constructor(sections = DEFAULT_SECTIONS, initialEntries = []) {
    if (!Array.isArray(sections)) {
      throw new PortfolioValidationError('Sections must be an array.', {
        code: 'INVALID_FIELD',
        field: 'sections'
      })
    }
    for (const section of sections) {
      this.registerSection(section)
    }
    this.addEntries(initialEntries)
  }

  registerSection(section) {
    if (!section || typeof section !== 'object' || Array.isArray(section)) {
      throw new PortfolioValidationError('Section must be a non-null object.', {
        code: 'INVALID_FIELD',
        field: 'section'
      })
    }
    const key = requireSectionString(section.key, 'key')
    const step = requireSectionString(section.step, 'step')
    const title = requireSectionString(section.title, 'title')
    const { order } = section
    if (typeof order !== 'number' || !Number.isFinite(order) || order < 0) {
      throw new PortfolioValidationError(
        'Section field "order" must be a finite number >= 0.',
        { code: 'INVALID_FIELD', field: 'order' }
      )
    }
    if (this.#sections.has(key)) {
      throw new PortfolioValidationError(
        `Section "${key}" is already registered.`,
        { code: 'DUPLICATE_ID', field: 'key' }
      )
    }
    this.#sections.set(key, { key, step, title, order })
  }

  hasSection(sectionKey) {
    return typeof sectionKey === 'string' && this.#sections.has(sectionKey.trim())
  }

  getSections() {
    return [...this.#sections.values()]
      .sort((a, b) => a.order - b.order)
      .map(section => ({ ...section }))
  }

  #validateNewEntry(entry, batchSeenIds = null) {
    if (!(entry instanceof PortfolioEntry)) {
      throw new PortfolioValidationError(
        'Entry must be an instance of PortfolioEntry.',
        { code: 'INVALID_FIELD', field: 'entry' }
      )
    }
    if (!this.hasSection(entry.sectionKey)) {
      throw new PortfolioValidationError(
        `Unknown section "${entry.sectionKey}" for entry "${entry.id}".`,
        { code: 'UNKNOWN_SECTION', field: 'sectionKey' }
      )
    }
    if (
      this.#entriesById.has(entry.id) ||
      (batchSeenIds && batchSeenIds.has(entry.id))
    ) {
      throw new PortfolioValidationError(
        `Duplicate entry id "${entry.id}".`,
        { code: 'DUPLICATE_ID', field: 'id' }
      )
    }
  }

  addEntry(entry) {
    this.#validateNewEntry(entry)
    this.#entries.push(entry)
    this.#entriesById.set(entry.id, entry)
    return entry
  }

  addEntries(entries) {
    if (!Array.isArray(entries)) {
      throw new PortfolioValidationError('Entries must be an array.', {
        code: 'INVALID_FIELD',
        field: 'entries'
      })
    }
    // Validate the full batch before committing so partial failures never corrupt catalog state.
    const batchSeenIds = new Set()
    for (const entry of entries) {
      this.#validateNewEntry(entry, batchSeenIds)
      batchSeenIds.add(entry.id)
    }
    for (const entry of entries) {
      this.#entries.push(entry)
      this.#entriesById.set(entry.id, entry)
    }
    return entries.length
  }

  getEntry(id) {
    if (typeof id !== 'string') {
      return null
    }
    return this.#entriesById.get(id.trim()) ?? null
  }

  getSectionEntries(sectionKey) {
    if (!this.hasSection(sectionKey)) {
      throw new PortfolioValidationError(`Unknown section "${sectionKey}".`, {
        code: 'UNKNOWN_SECTION',
        field: 'sectionKey'
      })
    }
    const key = sectionKey.trim()
    return this.#entries
      .filter(entry => entry.sectionKey === key)
      .sort((a, b) => a.order - b.order)
  }

  getAllEntries() {
    return [...this.#entries]
  }

  getAllTags(sectionKey = null) {
    const source =
      sectionKey === null ? this.#entries : this.getSectionEntries(sectionKey)
    const seen = new Set()
    const tags = []
    for (const entry of source) {
      for (const tag of entry.tags) {
        const lower = tag.toLowerCase()
        if (!seen.has(lower)) {
          seen.add(lower)
          tags.push(tag)
        }
      }
    }
    return tags
  }

  getAllCategories(sectionKey = 'projects') {
    const entries = this.getSectionEntries(sectionKey)
    const seen = new Set()
    const categories = []
    for (const entry of entries) {
      if (typeof entry.category === 'string' && entry.category.trim() !== '') {
        const lower = entry.category.toLowerCase()
        if (!seen.has(lower)) {
          seen.add(lower)
          categories.push(entry.category)
        }
      }
    }
    return categories
  }

  getSummaryStats() {
    let projectCount = 0
    let skillCount = 0
    let activityCount = 0
    let journeyCount = 0
    let contactCount = 0

    for (const entry of this.#entries) {
      if (entry instanceof ProjectEntry) projectCount += 1
      else if (entry instanceof SkillEntry) skillCount += 1
      else if (entry instanceof ActivityEntry) activityCount += 1
      else if (entry instanceof JourneyStepEntry) journeyCount += 1
      else if (entry instanceof ContactEntry) contactCount += 1
    }

    return {
      totalEntries: this.#entries.length,
      sectionCount: this.#sections.size,
      projectCount,
      skillCount,
      activityCount,
      journeyCount,
      contactCount
    }
  }
}
