import { PortfolioCatalog } from './PortfolioCatalog.mjs'
import { PortfolioValidationError } from './PortfolioEntry.mjs'
import { FilterCriteria } from './PortfolioQueryService.mjs'

function requireNonEmptyKey(value, field) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new PortfolioValidationError(
      `Field "${field}" must be a non-empty string.`,
      { code: 'INVALID_FIELD', field }
    )
  }
  return value.trim()
}

export class SectionViewState {
  #sectionKey
  #expanded
  #expandedDetailIds

  constructor({ sectionKey, expanded = true, expandedDetailIds = [] } = {}) {
    this.#sectionKey = requireNonEmptyKey(sectionKey, 'sectionKey')
    if (typeof expanded !== 'boolean') {
      throw new PortfolioValidationError(
        'Field "expanded" must be a boolean.',
        { code: 'INVALID_FIELD', field: 'expanded' }
      )
    }
    if (!Array.isArray(expandedDetailIds)) {
      throw new PortfolioValidationError(
        'Field "expandedDetailIds" must be an array.',
        { code: 'INVALID_FIELD', field: 'expandedDetailIds' }
      )
    }
    const detailIds = new Set()
    for (const id of expandedDetailIds) {
      detailIds.add(requireNonEmptyKey(id, 'expandedDetailIds'))
    }
    this.#expanded = expanded
    this.#expandedDetailIds = detailIds
  }

  get sectionKey() {
    return this.#sectionKey
  }

  get expanded() {
    return this.#expanded
  }

  get expandedDetailIds() {
    return [...this.#expandedDetailIds]
  }

  toggleExpanded() {
    this.#expanded = !this.#expanded
    return this.#expanded
  }

  setExpanded(bool) {
    if (typeof bool !== 'boolean') {
      throw new PortfolioValidationError('Expected boolean for expanded.', {
        code: 'INVALID_FIELD',
        field: 'expanded'
      })
    }
    this.#expanded = bool
  }

  toggleDetail(entryId) {
    const id = requireNonEmptyKey(entryId, 'entryId')
    if (this.#expandedDetailIds.has(id)) {
      this.#expandedDetailIds.delete(id)
      return false
    }
    this.#expandedDetailIds.add(id)
    return true
  }

  isDetailExpanded(entryId) {
    if (typeof entryId !== 'string') {
      return false
    }
    return this.#expandedDetailIds.has(entryId.trim())
  }

  setDetailExpanded(entryId, bool) {
    const id = requireNonEmptyKey(entryId, 'entryId')
    if (typeof bool !== 'boolean') {
      throw new PortfolioValidationError('Expected boolean for detail state.', {
        code: 'INVALID_FIELD',
        field: 'expanded'
      })
    }
    if (bool) {
      this.#expandedDetailIds.add(id)
    } else {
      this.#expandedDetailIds.delete(id)
    }
  }

  clone() {
    return new SectionViewState({
      sectionKey: this.#sectionKey,
      expanded: this.#expanded,
      expandedDetailIds: [...this.#expandedDetailIds]
    })
  }

  toJSON() {
    return {
      sectionKey: this.#sectionKey,
      expanded: this.#expanded,
      expandedDetailIds: [...this.#expandedDetailIds]
    }
  }
}

export class PortfolioUIStateManager {
  #catalog
  #sectionStates = new Map()
  #criteria
  #validEntryIdsBySection = new Map()

  constructor(catalog, initialCriteria = new FilterCriteria()) {
    if (!(catalog instanceof PortfolioCatalog)) {
      throw new PortfolioValidationError(
        'PortfolioUIStateManager requires a valid PortfolioCatalog.',
        { code: 'INVALID_FIELD', field: 'catalog' }
      )
    }
    if (!(initialCriteria instanceof FilterCriteria)) {
      throw new PortfolioValidationError(
        'initialCriteria must be an instance of FilterCriteria.',
        { code: 'INVALID_FIELD', field: 'criteria' }
      )
    }
    this.#catalog = catalog
    this.#criteria = initialCriteria

    for (const section of catalog.getSections()) {
      this.#sectionStates.set(
        section.key,
        new SectionViewState({ sectionKey: section.key, expanded: true })
      )
      const validIds = new Set(
        catalog.getSectionEntries(section.key).map(entry => entry.id)
      )
      this.#validEntryIdsBySection.set(section.key, validIds)
    }
  }

  #getSectionState(sectionKey) {
    if (typeof sectionKey !== 'string' || !this.#sectionStates.has(sectionKey.trim())) {
      throw new PortfolioValidationError(`Unknown section "${sectionKey}".`, {
        code: 'UNKNOWN_SECTION',
        field: 'sectionKey'
      })
    }
    return this.#sectionStates.get(sectionKey.trim())
  }

  #assertEntryInSection(sectionKey, entryId) {
    const state = this.#getSectionState(sectionKey)
    const id = requireNonEmptyKey(entryId, 'entryId')
    const validIds = this.#validEntryIdsBySection.get(state.sectionKey)
    if (!validIds || !validIds.has(id)) {
      throw new PortfolioValidationError(
        `Entry "${id}" does not exist in section "${state.sectionKey}".`,
        { code: 'INVALID_FIELD', field: 'entryId' }
      )
    }
    return { state, id }
  }

  toggleSection(sectionKey) {
    return this.#getSectionState(sectionKey).toggleExpanded()
  }

  setSectionExpanded(sectionKey, expanded) {
    this.#getSectionState(sectionKey).setExpanded(expanded)
  }

  isSectionExpanded(sectionKey) {
    return this.#getSectionState(sectionKey).expanded
  }

  toggleEntryDetail(sectionKey, entryId) {
    const { state, id } = this.#assertEntryInSection(sectionKey, entryId)
    return state.toggleDetail(id)
  }

  isEntryDetailExpanded(sectionKey, entryId) {
    const { state, id } = this.#assertEntryInSection(sectionKey, entryId)
    return state.isDetailExpanded(id)
  }

  getCriteria() {
    return this.#criteria
  }

  updateCriteria(updaterOrCriteria) {
    const next =
      typeof updaterOrCriteria === 'function'
        ? updaterOrCriteria(this.#criteria)
        : updaterOrCriteria
    if (!(next instanceof FilterCriteria)) {
      throw new PortfolioValidationError(
        'Updated criteria must be an instance of FilterCriteria.',
        { code: 'INVALID_FIELD', field: 'criteria' }
      )
    }
    this.#criteria = next
    return this.#criteria
  }

  tryUpdateCriteria(updater) {
    try {
      const criteria = this.updateCriteria(updater)
      return { ok: true, criteria }
    } catch (error) {
      return { ok: false, error, criteria: this.#criteria }
    }
  }

  resetFilters() {
    this.#criteria = new FilterCriteria()
    return this.#criteria
  }

  clone() {
    // Re-instantiate via constructor so private # fields are properly bound on the clone.
    const next = new PortfolioUIStateManager(this.#catalog, this.#criteria)
    for (const [key, state] of this.#sectionStates.entries()) {
      next.#sectionStates.set(key, state.clone())
    }
    return next
  }

  snapshot() {
    const sections = {}
    for (const [key, state] of this.#sectionStates.entries()) {
      Object.defineProperty(sections, key, {
        value: state.toJSON(),
        enumerable: true,
        configurable: true,
        writable: true
      })
    }
    return {
      sections,
      criteria: this.#criteria.toJSON()
    }
  }

  static hydrate(catalog, rawJson) {
    const manager = new PortfolioUIStateManager(catalog)
    if (!rawJson) {
      return manager
    }

    let parsed = rawJson
    if (typeof rawJson === 'string') {
      try {
        parsed = JSON.parse(rawJson)
      } catch {
        return manager
      }
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return manager
    }

    if (parsed.criteria && typeof parsed.criteria === 'object') {
      try {
        manager.updateCriteria(FilterCriteria.fromJSON(parsed.criteria))
      } catch {
        manager.resetFilters()
      }
    }

    if (
      parsed.sections &&
      typeof parsed.sections === 'object' &&
      !Array.isArray(parsed.sections)
    ) {
      for (const sectionKey of Object.keys(parsed.sections)) {
        if (!Object.hasOwn(parsed.sections, sectionKey)) {
          continue
        }
        const rawState = parsed.sections[sectionKey]
        if (
          !manager.#sectionStates.has(sectionKey) ||
          !rawState ||
          typeof rawState !== 'object' ||
          Array.isArray(rawState)
        ) {
          continue
        }
        const targetState = manager.#sectionStates.get(sectionKey)
        const validIds = manager.#validEntryIdsBySection.get(sectionKey)

        if (typeof rawState.expanded === 'boolean') {
          targetState.setExpanded(rawState.expanded)
        }
        if (Array.isArray(rawState.expandedDetailIds)) {
          for (const entryId of rawState.expandedDetailIds) {
            if (typeof entryId === 'string' && validIds.has(entryId.trim())) {
              targetState.setDetailExpanded(entryId.trim(), true)
            }
          }
        }
      }
    }

    return manager
  }
}
