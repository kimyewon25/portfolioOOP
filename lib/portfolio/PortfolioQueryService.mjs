import { PortfolioCatalog } from './PortfolioCatalog.mjs'
import { PortfolioValidationError } from './PortfolioEntry.mjs'

export const ALLOWED_SORT_MODES = Object.freeze([
  'default',
  'title-asc',
  'title-desc',
  'highlight-first'
])

export class FilterCriteria {
  #keyword
  #selectedTags
  #category
  #sortBy

  constructor(params = {}) {
    if (!params || typeof params !== 'object' || Array.isArray(params)) {
      throw new PortfolioValidationError(
        'FilterCriteria options must be a plain object.',
        { code: 'INVALID_FIELD', field: 'criteria' }
      )
    }

    const {
      keyword = '',
      selectedTags = [],
      category = 'all',
      sortBy = 'default'
    } = params

    if (typeof keyword !== 'string') {
      throw new PortfolioValidationError('Keyword must be a string.', {
        code: 'INVALID_FIELD',
        field: 'keyword'
      })
    }

    if (!Array.isArray(selectedTags)) {
      throw new PortfolioValidationError('selectedTags must be an array.', {
        code: 'INVALID_FIELD',
        field: 'selectedTags'
      })
    }
    const seen = new Set()
    const normalizedTags = []
    for (const tag of selectedTags) {
      if (typeof tag !== 'string' || tag.trim() === '') {
        throw new PortfolioValidationError(
          'Each selected tag must be a non-empty string.',
          { code: 'INVALID_FIELD', field: 'selectedTags' }
        )
      }
      const trimmed = tag.trim()
      const lower = trimmed.toLowerCase()
      if (!seen.has(lower)) {
        seen.add(lower)
        normalizedTags.push(trimmed)
      }
    }

    if (typeof category !== 'string' || category.trim() === '') {
      throw new PortfolioValidationError(
        'Category must be a non-empty string.',
        { code: 'INVALID_FIELD', field: 'category' }
      )
    }
    const trimmedCategory = category.trim()
    const normalizedCategory =
      trimmedCategory.toLowerCase() === 'all' ? 'all' : trimmedCategory

    if (typeof sortBy !== 'string' || !ALLOWED_SORT_MODES.includes(sortBy)) {
      throw new PortfolioValidationError(`Invalid sort mode "${sortBy}".`, {
        code: 'INVALID_SORT',
        field: 'sortBy'
      })
    }

    this.#keyword = keyword
    this.#selectedTags = normalizedTags
    this.#category = normalizedCategory
    this.#sortBy = sortBy
  }

  get keyword() {
    return this.#keyword
  }

  get selectedTags() {
    return [...this.#selectedTags]
  }

  get category() {
    return this.#category
  }

  get sortBy() {
    return this.#sortBy
  }

  withKeyword(keyword) {
    return new FilterCriteria({
      keyword,
      selectedTags: this.#selectedTags,
      category: this.#category,
      sortBy: this.#sortBy
    })
  }

  toggleTag(tag) {
    if (typeof tag !== 'string' || tag.trim() === '') {
      throw new PortfolioValidationError('Tag must be a non-empty string.', {
        code: 'INVALID_FIELD',
        field: 'tag'
      })
    }
    const trimmed = tag.trim()
    const lower = trimmed.toLowerCase()
    const exists = this.#selectedTags.some(t => t.toLowerCase() === lower)
    const nextTags = exists
      ? this.#selectedTags.filter(t => t.toLowerCase() !== lower)
      : [...this.#selectedTags, trimmed]

    return new FilterCriteria({
      keyword: this.#keyword,
      selectedTags: nextTags,
      category: this.#category,
      sortBy: this.#sortBy
    })
  }

  withCategory(category) {
    return new FilterCriteria({
      keyword: this.#keyword,
      selectedTags: this.#selectedTags,
      category,
      sortBy: this.#sortBy
    })
  }

  withSortBy(sortBy) {
    return new FilterCriteria({
      keyword: this.#keyword,
      selectedTags: this.#selectedTags,
      category: this.#category,
      sortBy
    })
  }

  clear() {
    return new FilterCriteria()
  }

  isDefault() {
    return (
      this.#keyword.trim() === '' &&
      this.#selectedTags.length === 0 &&
      this.#category === 'all' &&
      this.#sortBy === 'default'
    )
  }

  toJSON() {
    return {
      keyword: this.#keyword,
      selectedTags: [...this.#selectedTags],
      category: this.#category,
      sortBy: this.#sortBy
    }
  }

  static fromJSON(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new PortfolioValidationError(
        'FilterCriteria JSON must be a non-null object.',
        { code: 'INVALID_FIELD', field: 'criteria' }
      )
    }
    return new FilterCriteria({
      keyword: 'keyword' in raw ? raw.keyword : '',
      selectedTags: 'selectedTags' in raw ? raw.selectedTags : [],
      category: 'category' in raw ? raw.category : 'all',
      sortBy: 'sortBy' in raw ? raw.sortBy : 'default'
    })
  }
}

export class PortfolioQueryService {
  #catalog

  constructor(catalog) {
    if (!(catalog instanceof PortfolioCatalog)) {
      throw new PortfolioValidationError(
        'PortfolioQueryService requires a valid PortfolioCatalog.',
        { code: 'INVALID_FIELD', field: 'catalog' }
      )
    }
    this.#catalog = catalog
  }

  querySection(sectionKey, criteria = new FilterCriteria()) {
    if (!(criteria instanceof FilterCriteria)) {
      throw new PortfolioValidationError(
        'Query criteria must be an instance of FilterCriteria.',
        { code: 'INVALID_FIELD', field: 'criteria' }
      )
    }

    const baseEntries = this.#catalog.getSectionEntries(sectionKey)
    const totalCount = baseEntries.length

    if (criteria.isDefault()) {
      return {
        items: baseEntries,
        totalCount,
        matchedCount: totalCount,
        isFiltered: false
      }
    }

    const categoryTarget = criteria.category.toLowerCase()
    const filtered = baseEntries.filter(entry => {
      if (!entry.matchesQuery(criteria.keyword)) {
        return false
      }
      if (
        criteria.selectedTags.length > 0 &&
        !criteria.selectedTags.every(tag => entry.hasTag(tag))
      ) {
        return false
      }
      if (categoryTarget !== 'all') {
        if (
          typeof entry.category !== 'string' ||
          entry.category.toLowerCase() !== categoryTarget
        ) {
          return false
        }
      }
      return true
    })

    const sorted = [...filtered].sort((a, b) => {
      switch (criteria.sortBy) {
        case 'title-asc':
          return a.title.localeCompare(b.title, 'en') || a.order - b.order
        case 'title-desc':
          return b.title.localeCompare(a.title, 'en') || a.order - b.order
        case 'highlight-first':
          return b.getSortWeight() - a.getSortWeight() || a.order - b.order
        case 'default':
        default:
          return a.order - b.order
      }
    })

    return {
      items: sorted,
      totalCount,
      matchedCount: sorted.length,
      isFiltered: true
    }
  }
}
