import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PortfolioUIStateManager,
  createDefaultPortfolioCatalog
} from '../lib/portfolio/index.mjs'

test('Regression: snapshot() preserves Object.prototype and round-trips __proto__ section key safely', () => {
  const catalog = createDefaultPortfolioCatalog()
  catalog.registerSection({
    key: '__proto__',
    step: '08 · CUSTOM',
    title: 'Proto Key Section',
    order: 7
  })

  const manager = new PortfolioUIStateManager(catalog)
  manager.toggleSection('__proto__')
  assert.equal(manager.isSectionExpanded('__proto__'), false)

  const snapshot = manager.snapshot()
  assert.equal(Object.getPrototypeOf(snapshot.sections), Object.prototype)
  assert.equal(Object.hasOwn(snapshot.sections, '__proto__'), true)

  const restored = PortfolioUIStateManager.hydrate(
    catalog,
    JSON.stringify(snapshot)
  )
  assert.equal(restored.isSectionExpanded('__proto__'), false)
})
