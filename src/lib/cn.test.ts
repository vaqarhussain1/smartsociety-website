import { describe, it, expect } from 'vitest'
import { cn } from './cn'

describe('cn()', () => {
  it('merges independent classes', () => {
    expect(cn('px-4', 'py-2')).toBe('px-4 py-2')
  })

  it('resolves conflicting Tailwind classes — last wins', () => {
    expect(cn('px-4', 'px-6')).toBe('px-6')
  })

  it('omits falsy conditional values', () => {
    expect(cn('base', false && 'conditional')).toBe('base')
    expect(cn('base', undefined)).toBe('base')
  })

  it('handles conditional object syntax', () => {
    expect(cn({ 'text-red-500': true, 'text-green-500': false })).toBe(
      'text-red-500'
    )
  })
})
