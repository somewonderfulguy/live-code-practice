import { useState } from 'react'
import { ComponentDebounce, ComponentUseDebounce } from './debounce.resolved.js'
import { SearchablePosts } from './searchablePosts.resolved.js'
import type { Post } from './searchablePosts.resolved.js'
import { ProfileForm } from './controlledForm.resolved.js'
import type { ProfileValues } from './controlledForm.resolved.js'
import { TaskList } from './taskList.resolved.js'
import { Accordion } from './accordion.resolved.js'

const posts: Post[] = [
  { id: 1, title: 'TypeScript', body: 'Narrowing and typed transformations' },
  { id: 2, title: 'React', body: 'State ownership and effect cleanup' },
  { id: 3, title: 'Playwright', body: 'Reliable browser tests' },
]

function searchPosts(query: string, signal: AbortSignal): Promise<readonly Post[]> {
  return new Promise((resolve, reject) => {
    const abort = () => { clearTimeout(timer); reject(new Error('Request aborted')) }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      if (query.toLowerCase() === 'error') reject(new Error('Demo request failed. Change the query or retry.'))
      else resolve(posts.filter((post) => `${post.title} ${post.body}`.toLowerCase().includes(query.toLowerCase())))
    }, 300)
    if (signal.aborted) abort()
    else signal.addEventListener('abort', abort, { once: true })
  })
}

export function PracticePreview() {
  const [published, setPublished] = useState('')
  const [profile, setProfile] = useState<ProfileValues | null>(null)
  return <section aria-label="React reference examples">
    <h1>React practice references</h1>
    <p>These are solved examples. Open src/practice/react/README.md for the starter tasks.</p>
    <h2>Searchable posts</h2>
    <p>Search TypeScript, React or Playwright. Use “error” to see the failure state.</p>
    <SearchablePosts searchPosts={searchPosts} />
    <h2>Debounced callback</h2>
    <ComponentDebounce onSearch={setPublished} />
    <h2>Debounced value</h2>
    <ComponentUseDebounce onSearch={setPublished} />
    <p>Last published query: {published}</p>
    <h2>Controlled profile form</h2>
    <ProfileForm onSubmit={setProfile} />
    {profile && <div role="status">
      <p>Last submitted profile:</p>
      <pre>{JSON.stringify(profile, null, 2)}</pre>
    </div>}
    <h2>Editable task list</h2>
    <TaskList initialTasks={[
      { id: 'practice-form', title: 'Practise controlled forms', completed: true },
      { id: 'practice-list', title: 'Explain stable list keys', completed: false },
    ]} />
    <h2>Reusable accordion</h2>
    <Accordion items={[
      { id: 'state', title: 'Who owns the state?', content: <p>The accordion owns its active id unless the parent supplies activeId.</p> },
      { id: 'composition', title: 'What can a panel render?', content: <ul><li>Text and lists</li><li>Other React components</li></ul> },
    ]} />
  </section>
}
