import { describe, it, expect } from 'vitest'

describe('Footer exports', () => {
  it('Footer is a named export', async () => {
    const mod = await import('./Footer')
    expect(typeof mod.Footer).toBe('function')
  })

  it('has no default export', async () => {
    const mod = await import('./Footer')
    expect((mod as { default?: unknown }).default).toBeUndefined()
  })
})
