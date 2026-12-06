export class PortfolioValidationError extends Error {
  constructor(message, { code = 'INVALID_FIELD', field = null } = {}) {
    super(message)
    this.name = 'PortfolioValidationError'
    this.code = code
    this.field = field
  }
}

function assertObject(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new PortfolioValidationError(`${label} must be a non-null object.`, {
      code: 'INVALID_FIELD',
      field: label
    })
  }
}

function requireNonEmptyString(value, field) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new PortfolioValidationError(
      `Field "${field}" must be a non-empty string.`,
      { code: 'INVALID_FIELD', field }
    )
  }
  return value.trim()
}

function optionalNonEmptyString(value, field) {
  if (value === null || value === undefined) {
    return null
  }
  return requireNonEmptyString(value, field)
}

function requireNonNegativeOrder(value, field = 'order') {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new PortfolioValidationError(
      `Field "${field}" must be a finite number >= 0.`,
      { code: 'INVALID_FIELD', field }
    )
  }
  return value
}

function normalizeStringArray(values, field, { allowEmpty = true } = {}) {
  if (!Array.isArray(values)) {
    throw new PortfolioValidationError(
      `Field "${field}" must be an array of non-empty strings.`,
      { code: 'INVALID_FIELD', field }
    )
  }
  if (!allowEmpty && values.length === 0) {
    throw new PortfolioValidationError(
      `Field "${field}" must contain at least one non-empty string.`,
      { code: 'INVALID_FIELD', field }
    )
  }
  const seen = new Set()
  const result = []
  for (const item of values) {
    const trimmed = requireNonEmptyString(item, field)
    const lower = trimmed.toLowerCase()
    if (!seen.has(lower)) {
      seen.add(lower)
      result.push(trimmed)
    }
  }
  return result
}

function validateUrl(href, field, { allowMailto = false } = {}) {
  if (typeof href !== 'string' || href.trim() === '') {
    throw new PortfolioValidationError(
      `Field "${field}" must be a valid URL.`,
      { code: 'INVALID_URL', field }
    )
  }
  const trimmed = href.trim()
  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    throw new PortfolioValidationError(`Invalid URL for "${field}": ${href}`, {
      code: 'INVALID_URL',
      field
    })
  }

  const isHttp =
    (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
    parsed.hostname.trim() !== ''
  const isMailto =
    allowMailto &&
    parsed.protocol === 'mailto:' &&
    parsed.pathname.trim() !== ''

  if (!isHttp && !isMailto) {
    throw new PortfolioValidationError(
      `Disallowed URL protocol or host for "${field}": ${href}`,
      { code: 'INVALID_URL', field }
    )
  }
  return trimmed
}

export class PortfolioEntry {
  #id
  #sectionKey
  #title
  #summary
  #tags
  #order

  constructor(params) {
    assertObject(params, 'entry')
    const {
      id,
      sectionKey,
      title,
      summary,
      tags = [],
      order = 0
    } = params

    this.#id = requireNonEmptyString(id, 'id')
    this.#sectionKey = requireNonEmptyString(sectionKey, 'sectionKey')
    this.#title = requireNonEmptyString(title, 'title')
    this.#summary = requireNonEmptyString(summary, 'summary')
    this.#tags = normalizeStringArray(tags, 'tags', { allowEmpty: true })
    this.#order = requireNonNegativeOrder(order, 'order')
  }

  get id() {
    return this.#id
  }

  get sectionKey() {
    return this.#sectionKey
  }

  get title() {
    return this.#title
  }

  get summary() {
    return this.#summary
  }

  get tags() {
    return [...this.#tags]
  }

  get order() {
    return this.#order
  }

  hasTag(tag) {
    if (typeof tag !== 'string' || tag.trim() === '') {
      return false
    }
    const target = tag.trim().toLowerCase()
    return this.#tags.some(item => item.toLowerCase() === target)
  }

  getSearchableFields() {
    return [this.#title, this.#summary, ...this.#tags]
  }

  matchesQuery(keyword) {
    if (typeof keyword !== 'string') {
      return false
    }
    const normalized = keyword.trim().toLowerCase()
    if (normalized === '') {
      return true
    }
    return this.getSearchableFields().some(
      field => typeof field === 'string' && field.toLowerCase().includes(normalized)
    )
  }

  getSortWeight() {
    return 0
  }

  toDisplayModel() {
    return {
      id: this.#id,
      kind: 'entry',
      sectionKey: this.#sectionKey,
      title: this.#title,
      summary: this.#summary,
      tags: [...this.#tags],
      order: this.#order
    }
  }
}

export class ProjectEntry extends PortfolioEntry {
  #category
  #categoryBadge
  #statusBadge
  #statusColorScheme
  #recognition
  #subtitle
  #highlights
  #links
  #awarded

  constructor(params) {
    assertObject(params, 'project')
    const {
      id,
      sectionKey = 'projects',
      title,
      subtitle,
      summary,
      category,
      categoryBadge,
      statusBadge = null,
      statusColorScheme = 'purple',
      recognition = null,
      highlights,
      links = [],
      tags = [],
      order = 0,
      awarded = false
    } = params

    super({ id, sectionKey, title, summary, tags, order })

    this.#subtitle = requireNonEmptyString(subtitle, 'subtitle')
    this.#category = requireNonEmptyString(category, 'category')
    this.#categoryBadge = requireNonEmptyString(categoryBadge, 'categoryBadge')
    this.#statusBadge = optionalNonEmptyString(statusBadge, 'statusBadge')
    this.#statusColorScheme = requireNonEmptyString(
      statusColorScheme,
      'statusColorScheme'
    )
    this.#recognition = optionalNonEmptyString(recognition, 'recognition')
    this.#highlights = normalizeStringArray(highlights, 'highlights', {
      allowEmpty: false
    })

    if (!Array.isArray(links)) {
      throw new PortfolioValidationError('Field "links" must be an array.', {
        code: 'INVALID_FIELD',
        field: 'links'
      })
    }
    this.#links = links.map(link => {
      assertObject(link, 'links')
      const {
        label,
        href,
        variant = 'solid',
        external = true
      } = link
      if (typeof external !== 'boolean') {
        throw new PortfolioValidationError(
          'Link "external" must be a boolean.',
          { code: 'INVALID_FIELD', field: 'links' }
        )
      }
      return {
        label: requireNonEmptyString(label, 'links.label'),
        href: validateUrl(href, 'links'),
        variant: requireNonEmptyString(variant, 'links.variant'),
        external
      }
    })

    if (typeof awarded !== 'boolean') {
      throw new PortfolioValidationError('Field "awarded" must be a boolean.', {
        code: 'INVALID_FIELD',
        field: 'awarded'
      })
    }
    this.#awarded = awarded
  }

  get category() {
    return this.#category
  }

  get categoryBadge() {
    return this.#categoryBadge
  }

  get statusBadge() {
    return this.#statusBadge
  }

  get statusColorScheme() {
    return this.#statusColorScheme
  }

  get recognition() {
    return this.#recognition
  }

  get subtitle() {
    return this.#subtitle
  }

  get highlights() {
    return [...this.#highlights]
  }

  get links() {
    return this.#links.map(link => ({ ...link }))
  }

  get awarded() {
    return this.#awarded
  }

  getSearchableFields() {
    return [
      ...super.getSearchableFields(),
      this.#subtitle,
      this.#category,
      this.#categoryBadge,
      ...(this.#recognition ? [this.#recognition] : []),
      ...this.#highlights
    ]
  }

  getSortWeight() {
    return (this.#awarded ? 100 : 0) + (this.#links.length > 0 ? 10 : 0)
  }

  toDisplayModel() {
    return {
      ...super.toDisplayModel(),
      kind: 'project',
      subtitle: this.#subtitle,
      category: this.#category,
      categoryBadge: this.#categoryBadge,
      statusBadge: this.#statusBadge,
      statusColorScheme: this.#statusColorScheme,
      recognition: this.#recognition,
      highlights: [...this.#highlights],
      links: this.links,
      awarded: this.#awarded
    }
  }
}

const ALLOWED_SKILL_GROUPS = new Set([
  'languages',
  'frameworks',
  'ai',
  'certifications'
])

export class SkillEntry extends PortfolioEntry {
  #group
  #icons
  #badge
  #badgeColorScheme
  #detail

  constructor(params) {
    assertObject(params, 'skill')
    const {
      id,
      sectionKey = 'skills',
      title,
      summary = '',
      group,
      icons = [],
      badge = null,
      badgeColorScheme = 'teal',
      detail = null,
      tags = [],
      order = 0
    } = params

    const normalizedGroup = requireNonEmptyString(group, 'group')
    if (!ALLOWED_SKILL_GROUPS.has(normalizedGroup)) {
      throw new PortfolioValidationError(
        `Invalid skill group "${group}".`,
        { code: 'INVALID_FIELD', field: 'group' }
      )
    }

    const normalizedTitle = requireNonEmptyString(title, 'title')
    const normalizedBadge = optionalNonEmptyString(badge, 'badge')
    const normalizedDetail = optionalNonEmptyString(detail, 'detail')

    if (normalizedGroup === 'certifications') {
      if (!normalizedBadge) {
        throw new PortfolioValidationError(
          'Certification SkillEntry requires a non-empty "badge".',
          { code: 'INVALID_FIELD', field: 'badge' }
        )
      }
      if (!normalizedDetail) {
        throw new PortfolioValidationError(
          'Certification SkillEntry requires a non-empty "detail".',
          { code: 'INVALID_FIELD', field: 'detail' }
        )
      }
    }

    if (!Array.isArray(icons)) {
      throw new PortfolioValidationError('Field "icons" must be an array.', {
        code: 'INVALID_FIELD',
        field: 'icons'
      })
    }
    const normalizedIcons = icons.map(icon => {
      assertObject(icon, 'icons')
      return {
        src: requireNonEmptyString(icon.src, 'icons.src'),
        alt: requireNonEmptyString(icon.alt, 'icons.alt')
      }
    })

    const resolvedSummary =
      typeof summary === 'string' && summary.trim() !== ''
        ? summary.trim()
        : summary === '' || summary === null || summary === undefined
          ? normalizedGroup === 'certifications'
            ? normalizedDetail
            : `${normalizedTitle} (${normalizedGroup})`
          : summary

    super({
      id,
      sectionKey,
      title: normalizedTitle,
      summary: resolvedSummary,
      tags,
      order
    })

    this.#group = normalizedGroup
    this.#icons = normalizedIcons
    this.#badge = normalizedBadge
    this.#badgeColorScheme = requireNonEmptyString(
      badgeColorScheme,
      'badgeColorScheme'
    )
    this.#detail = normalizedDetail
  }

  get group() {
    return this.#group
  }

  get icons() {
    return this.#icons.map(icon => ({ ...icon }))
  }

  get badge() {
    return this.#badge
  }

  get badgeColorScheme() {
    return this.#badgeColorScheme
  }

  get detail() {
    return this.#detail
  }

  getSearchableFields() {
    return [
      ...super.getSearchableFields(),
      this.#group,
      ...(this.#badge ? [this.#badge] : []),
      ...(this.#detail ? [this.#detail] : [])
    ]
  }

  toDisplayModel() {
    return {
      ...super.toDisplayModel(),
      kind: 'skill',
      group: this.#group,
      icons: this.icons,
      badge: this.#badge,
      badgeColorScheme: this.#badgeColorScheme,
      detail: this.#detail
    }
  }
}

export class ActivityEntry extends PortfolioEntry {
  #roleBadge
  #badgeColorScheme
  #highlights
  #narrative

  constructor(params) {
    assertObject(params, 'activity')
    const {
      id,
      sectionKey = 'activities',
      title,
      summary,
      roleBadge = null,
      badgeColorScheme = 'teal',
      highlights = [],
      narrative = null,
      tags = [],
      order = 0
    } = params

    super({ id, sectionKey, title, summary, tags, order })

    this.#roleBadge = optionalNonEmptyString(roleBadge, 'roleBadge')
    this.#badgeColorScheme = requireNonEmptyString(
      badgeColorScheme,
      'badgeColorScheme'
    )
    this.#highlights = normalizeStringArray(highlights, 'highlights', {
      allowEmpty: true
    })
    this.#narrative = optionalNonEmptyString(narrative, 'narrative')

    if (this.#highlights.length === 0 && !this.#narrative) {
      throw new PortfolioValidationError(
        'ActivityEntry requires at least one highlight or a non-empty narrative.',
        { code: 'INVALID_FIELD', field: 'highlights' }
      )
    }
  }

  get roleBadge() {
    return this.#roleBadge
  }

  get badgeColorScheme() {
    return this.#badgeColorScheme
  }

  get highlights() {
    return [...this.#highlights]
  }

  get narrative() {
    return this.#narrative
  }

  getSearchableFields() {
    return [
      ...super.getSearchableFields(),
      ...(this.#roleBadge ? [this.#roleBadge] : []),
      ...this.#highlights,
      ...(this.#narrative ? [this.#narrative] : [])
    ]
  }

  toDisplayModel() {
    return {
      ...super.toDisplayModel(),
      kind: 'activity',
      roleBadge: this.#roleBadge,
      badgeColorScheme: this.#badgeColorScheme,
      highlights: [...this.#highlights],
      narrative: this.#narrative
    }
  }
}

export class JourneyStepEntry extends PortfolioEntry {
  #stepLabel
  #heading
  #description

  constructor(params) {
    assertObject(params, 'journey')
    const {
      id,
      sectionKey = 'journey',
      title,
      summary,
      stepLabel,
      heading,
      description,
      tags = [],
      order = 0
    } = params

    super({ id, sectionKey, title, summary, tags, order })

    this.#stepLabel = requireNonEmptyString(stepLabel, 'stepLabel')
    this.#heading = requireNonEmptyString(heading, 'heading')
    this.#description = requireNonEmptyString(description, 'description')
  }

  get stepLabel() {
    return this.#stepLabel
  }

  get heading() {
    return this.#heading
  }

  get description() {
    return this.#description
  }

  getSearchableFields() {
    return [
      ...super.getSearchableFields(),
      this.#stepLabel,
      this.#heading,
      this.#description
    ]
  }

  toDisplayModel() {
    return {
      ...super.toDisplayModel(),
      kind: 'journey',
      stepLabel: this.#stepLabel,
      heading: this.#heading,
      description: this.#description
    }
  }
}

export class ContactEntry extends PortfolioEntry {
  #handle
  #href
  #iconKey
  #external

  constructor(params) {
    assertObject(params, 'contact')
    const {
      id,
      sectionKey = 'contact',
      title,
      summary,
      handle,
      href,
      iconKey,
      external = true,
      tags = [],
      order = 0
    } = params

    super({ id, sectionKey, title, summary, tags, order })

    this.#handle = requireNonEmptyString(handle, 'handle')
    this.#href = validateUrl(href, 'href', { allowMailto: true })
    this.#iconKey = requireNonEmptyString(iconKey, 'iconKey')
    if (typeof external !== 'boolean') {
      throw new PortfolioValidationError(
        'Field "external" must be a boolean.',
        { code: 'INVALID_FIELD', field: 'external' }
      )
    }
    this.#external = external
  }

  get handle() {
    return this.#handle
  }

  get href() {
    return this.#href
  }

  get iconKey() {
    return this.#iconKey
  }

  get external() {
    return this.#external
  }

  getSearchableFields() {
    return [...super.getSearchableFields(), this.#handle, this.#href]
  }

  toDisplayModel() {
    return {
      ...super.toDisplayModel(),
      kind: 'contact',
      handle: this.#handle,
      href: this.#href,
      iconKey: this.#iconKey,
      external: this.#external
    }
  }
}
