import assert from 'node:assert/strict'
import { act, createElement as h } from 'react'
import { createHarness } from '../../_checks/dom.mjs'

export default {
  file: 'taskList.tsx', reference: 'taskList.resolved.tsx',
  async test({ TaskList }) {
    const ui = await createHarness()
    const initialTasks = Object.freeze([
      Object.freeze({ id: 'task-0', title: 'Read', completed: false }),
      Object.freeze({ id: 'task-2', title: 'Ship', completed: true }),
    ])
    const labelText = (label) => {
      const copy = label.cloneNode(true)
      copy.querySelectorAll('input,select,textarea').forEach((control) => control.remove())
      return copy.textContent.trim()
    }
    const byLabel = (name) => {
      const element = [...ui.container.querySelectorAll('input,select')].find((input) =>
        input.getAttribute('aria-label') === name || [...(input.labels ?? [])].some((label) => labelText(label) === name))
      assert.ok(element, `Missing field: ${name}`)
      return element
    }
    const button = (name) => {
      const element = [...ui.container.querySelectorAll('button')].find((item) => (item.getAttribute('aria-label') ?? item.textContent.trim()) === name)
      assert.ok(element, `Missing button: ${name}`)
      return element
    }
    const summary = () => ui.container.querySelector('[aria-label="Task summary"]').textContent
    const submit = async (field) => {
      await act(async () => field.closest('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true })))
    }
    const selectFilter = async (value) => {
      await act(async () => {
        const select = byLabel('Show tasks')
        select.value = value
        select.dispatchEvent(new window.Event('change', { bubbles: true }))
      })
    }
    try {
      await ui.render(h(TaskList, { initialTasks }))
      assert.equal(summary(), '1 of 2 completed')
      await ui.render(h(TaskList, { initialTasks: [{ id: 'ignored', title: 'Replacement', completed: false }] }))
      assert.equal(summary(), '1 of 2 completed', 'initialTasks must seed initial mount only')
      assert.doesNotMatch(ui.container.textContent, /Replacement/)

      await ui.input(byLabel('New task'), '   ')
      await submit(byLabel('New task'))
      assert.equal(summary(), '1 of 2 completed', 'blank additions must be ignored')
      await ui.input(byLabel('New task'), '  Practise React  ')
      await submit(byLabel('New task'))
      assert.equal(byLabel('New task').value, '')
      assert.equal(summary(), '1 of 3 completed')
      assert.ok(byLabel('Complete Practise React'))

      await ui.click(button('Edit Read'))
      await ui.input(byLabel('Edit task'), '  ')
      await submit(byLabel('Edit task'))
      assert.ok(byLabel('Complete Read'), 'blank edits must leave the task unchanged')
      assert.equal(byLabel('Edit task').value, '  ')
      await ui.input(byLabel('Edit task'), '  Read docs  ')
      await submit(byLabel('Edit task'))
      assert.ok(byLabel('Complete Read docs'))
      assert.equal(summary(), '1 of 3 completed')

      await ui.click(button('Edit Practise React'))
      await ui.input(byLabel('Edit task'), 'Discard this')
      await ui.click(button('Cancel edit'))
      assert.ok(byLabel('Complete Practise React'))
      assert.doesNotMatch(ui.container.textContent, /Discard this/)
      await ui.click(button('Edit Read docs'))
      await ui.input(byLabel('Edit task'), 'Unsaved draft')
      await ui.click(button('Edit Practise React'))
      assert.equal(byLabel('Edit task').value, 'Practise React', 'switching edits must load the selected task')
      assert.equal([...ui.container.querySelectorAll('input')].filter((input) => [...(input.labels ?? [])].some((label) => labelText(label) === 'Edit task')).length, 1)
      await ui.click(button('Cancel edit'))

      await selectFilter('active')
      assert.equal(ui.container.querySelectorAll('[aria-label="Tasks"] > li').length, 2)
      assert.equal(summary(), '1 of 3 completed', 'summary must describe all tasks, not only visible tasks')
      await ui.click(byLabel('Complete Read docs'))
      assert.equal(summary(), '2 of 3 completed')
      assert.equal(ui.container.querySelectorAll('[aria-label="Tasks"] > li').length, 1)
      assert.ok(byLabel('Complete Practise React'))

      await selectFilter('completed')
      const survivingRow = byLabel('Complete Ship').closest('li')
      await ui.click(button('Delete Read docs'))
      assert.equal(summary(), '1 of 2 completed')
      assert.equal(byLabel('Complete Ship').closest('li'), survivingRow, 'stable keys must preserve the unaffected row')
      await ui.click(button('Delete Ship'))
      assert.equal(summary(), '0 of 1 completed')
      assert.match(ui.container.querySelector('[role="status"]').textContent, /No tasks found/)

      await selectFilter('all')
      await ui.input(byLabel('New task'), 'After deletion')
      await submit(byLabel('New task'))
      await ui.click(byLabel('Complete After deletion'))
      assert.equal(summary(), '1 of 2 completed')
      assert.equal(byLabel('Complete Practise React').checked, false, 'new IDs must not collide with retained tasks')
      await ui.click(button('Edit After deletion'))
      await ui.input(byLabel('Edit task'), 'Discard on delete')
      await ui.click(button('Delete After deletion'))
      assert.equal(summary(), '0 of 1 completed')
      assert.equal(ui.container.querySelector('button[type="submit"]')?.textContent, 'Add task')
      assert.equal([...ui.container.querySelectorAll('input')].some((input) => [...(input.labels ?? [])].some((label) => labelText(label) === 'Edit task')), false, 'deleting the edited task must close the editor')
      assert.deepEqual(initialTasks, [
        { id: 'task-0', title: 'Read', completed: false },
        { id: 'task-2', title: 'Ship', completed: true },
      ], 'input tasks must remain unchanged')
    } finally { await ui.cleanup() }
  },
}
