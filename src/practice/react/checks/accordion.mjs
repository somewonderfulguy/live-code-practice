import assert from 'node:assert/strict'
import { createElement as h, Fragment } from 'react'
import { createHarness } from '../../_checks/dom.mjs'

export default {
  file: 'accordion.tsx', reference: 'accordion.resolved.tsx',
  async test({ Accordion }) {
    const ui = await createHarness()
    const items = [
      { id: 'alpha', title: 'Alpha', content: h('strong', null, 'First content') },
      { id: 'beta', title: 'Beta', content: 'Second content' },
    ]
    const buttons = () => [...ui.container.querySelectorAll('h3 > button')]
    const expanded = () => buttons().filter((button) => button.getAttribute('aria-expanded') === 'true').map((button) => button.textContent)
    const click = async (title) => {
      const button = buttons().find((candidate) => candidate.textContent === title)
      assert.ok(button, `Expected a heading button for ${title}`)
      await ui.click(button)
    }
    function assertPanelLinks() {
      for (const button of buttons()) {
        assert.equal(button.type, 'button')
        const panel = ui.container.ownerDocument.getElementById(button.getAttribute('aria-controls'))
        assert.ok(panel && ui.container.contains(panel), 'aria-controls must reference this accordion panel')
        assert.equal(panel.getAttribute('role'), 'region')
        assert.equal(panel.getAttribute('aria-labelledby'), button.id)
        assert.equal(panel.hidden, button.getAttribute('aria-expanded') !== 'true')
      }
    }
    try {
      const changes = []
      await ui.render(h(Accordion, { items, onActiveChange: (id) => changes.push(id) }))
      assert.deepEqual(expanded(), [])
      assert.deepEqual(changes, [], 'mount must not notify a user change')
      assert.equal(ui.container.querySelector('strong').textContent, 'First content', 'panel content accepts React nodes')
      assertPanelLinks()
      await click('Alpha')
      assert.deepEqual(expanded(), ['Alpha'])
      await click('Beta')
      assert.deepEqual(expanded(), ['Beta'], 'only one panel may be open')
      await click('Beta')
      assert.deepEqual(expanded(), [])
      assert.deepEqual(changes, ['alpha', 'beta', null])
      assertPanelLinks()

      // A default is used on mount only, even after the parent rerenders.
      await ui.render(h(Accordion, { key: 'default', items, defaultActiveId: 'beta' }))
      assert.deepEqual(expanded(), ['Beta'])
      await ui.render(h(Accordion, { key: 'default', items, defaultActiveId: 'alpha' }))
      assert.deepEqual(expanded(), ['Beta'])
      const betaTriggerId = buttons()[1].id
      await ui.render(h(Accordion, { key: 'default', items: [...items].reverse() }))
      assert.deepEqual(expanded(), ['Beta'], 'selection must follow stable item IDs after reordering')
      assert.equal(buttons()[0].id, betaTriggerId, 'ARIA IDs must remain stable after reordering')
      await ui.render(h(Accordion, { key: 'default', items: [items[0]] }))
      assert.deepEqual(expanded(), [], 'removing the selected item leaves all remaining panels closed')

      // Parent-controlled selection changes only when the parent changes props.
      const controlledChanges = []
      const onActiveChange = (id) => controlledChanges.push(id)
      await ui.render(h(Accordion, { key: 'controlled', items, activeId: 'alpha', onActiveChange }))
      await click('Beta')
      assert.deepEqual(controlledChanges, ['beta'])
      assert.deepEqual(expanded(), ['Alpha'])
      await ui.render(h(Accordion, { key: 'controlled', items, activeId: 'beta', onActiveChange }))
      assert.deepEqual(expanded(), ['Beta'])
      await click('Beta')
      assert.deepEqual(controlledChanges, ['beta', null])
      assert.deepEqual(expanded(), ['Beta'])
      await ui.render(h(Accordion, { key: 'controlled', items, activeId: null, onActiveChange }))
      assert.deepEqual(expanded(), [], 'null is an explicit controlled closed state')
      await click('Alpha')
      assert.deepEqual(controlledChanges, ['beta', null, 'alpha'])
      assert.deepEqual(expanded(), [])
      await ui.render(h(Accordion, { key: 'controlled', items, activeId: 'missing', onActiveChange }))
      assert.deepEqual(expanded(), [])
      assert.deepEqual(controlledChanges, ['beta', null, 'alpha'], 'unknown IDs must not trigger a corrective callback')
      await ui.render(h(Accordion, { key: 'read-only', items, activeId: 'alpha' }))
      await click('Beta')
      assert.deepEqual(expanded(), ['Alpha'], 'controlled state must remain controlled without a change callback')

      await ui.render(h(Fragment, null,
        h(Accordion, { key: 'one', items, defaultActiveId: 'alpha' }),
        h(Accordion, { key: 'two', items, defaultActiveId: 'beta' }),
      ))
      assert.deepEqual(expanded(), ['Alpha', 'Beta'])
      const ids = [...ui.container.querySelectorAll('[id]')].map((element) => element.id)
      assert.equal(ids.length, new Set(ids).size, 'multiple instances must not share trigger or panel IDs')
      assertPanelLinks()
      await ui.render(h(Accordion, { key: 'empty', items: [] }))
      assert.equal(buttons().length, 0)
    } finally { await ui.cleanup() }
  },
}
