import assert from 'node:assert/strict'
import { act, createElement as h } from 'react'
import { createHarness } from '../../_checks/dom.mjs'

export default {
  file: 'controlledForm.tsx', reference: 'controlledForm.resolved.tsx',
  async test({ ProfileForm }) {
    const ui = await createHarness()
    const submissions = []
    const field = (label) => [...ui.container.querySelectorAll('label')]
      .find((element) => element.textContent.trim() === label)?.control
    const select = async (value) => {
      await act(async () => {
        const element = field('Role')
        element.value = value
        element.dispatchEvent(new window.Event('change', { bubbles: true }))
      })
    }
    const submit = async () => {
      await act(async () => ui.container.querySelector('form')
        .dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true })))
    }
    const assertError = (label) => {
      const input = field(label)
      assert.equal(input.getAttribute('aria-invalid'), 'true', `${label}: mark invalid fields`)
      const errorId = input.getAttribute('aria-describedby')
      assert.ok(errorId, `${label}: associate the error with its field`)
      assert.ok(document.getElementById(errorId)?.textContent.trim(), `${label}: render the associated error`)
    }
    try {
      await ui.render(h(ProfileForm, { onSubmit: (values) => submissions.push(values) }))
      assert.equal(field('Full name').value, '')
      assert.equal(field('Email').value, '')
      assert.equal(field('Role').value, 'developer')
      assert.equal(field('Receive updates').checked, false)
      assert.equal(field('Company'), undefined)
      assert.equal(ui.container.querySelectorAll('[role="alert"]').length, 0)
      assert.equal(ui.container.querySelector('form').noValidate, true)
      await submit()
      assert.deepEqual(submissions, [])
      assertError('Full name')
      assertError('Email')
      await ui.input(field('Full name'), '   ')
      await ui.input(field('Email'), 'invalid@')
      await submit()
      assertError('Full name')
      assertError('Email')
      await ui.input(field('Full name'), '  Ada Lovelace  ')
      await ui.input(field('Email'), 'ada@example.com')
      await ui.click(field('Receive updates'))
      await submit()
      assert.deepEqual(submissions, [{
        name: 'Ada Lovelace', email: 'ada@example.com', role: 'developer', company: '', wantsUpdates: true,
      }])
      assert.equal(ui.container.querySelectorAll('[role="alert"]').length, 0)
      await select('lead')
      assert.equal(field('Company').value, '')
      await ui.input(field('Company'), '   ')
      await submit()
      assert.equal(submissions.length, 1)
      assertError('Company')
      await ui.input(field('Company'), '  Analytical Engines  ')
      await submit()
      assert.deepEqual(submissions[1], {
        name: 'Ada Lovelace', email: 'ada@example.com', role: 'lead', company: 'Analytical Engines', wantsUpdates: true,
      })
      await select('developer')
      assert.equal(field('Company'), undefined)
      await submit()
      assert.equal(submissions[2].company, '', 'hidden lead data must not leak into a developer payload')
      assert.equal(submissions[2].role, 'developer')
      await select('lead')
      await ui.input(field('Company'), '')
      await submit()
      assertError('Company')
      const reset = [...ui.container.querySelectorAll('button')].find((button) => button.textContent === 'Reset')
      assert.ok(reset)
      await ui.click(reset)
      assert.equal(field('Full name').value, '')
      assert.equal(field('Email').value, '')
      assert.equal(field('Role').value, 'developer')
      assert.equal(field('Receive updates').checked, false)
      assert.equal(field('Company'), undefined)
      assert.equal(ui.container.querySelectorAll('[role="alert"]').length, 0)
      assert.equal(submissions.length, 3, 'reset must not submit')
      await select('lead')
      assert.equal(field('Company').value, '', 'reset clears conditional field data too')
    } finally { await ui.cleanup() }
  },
}
