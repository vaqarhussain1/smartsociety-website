import { describe, it, expect } from 'vitest'
import { management, resident, additional } from './features'
import {
  SUBSCRIPTION_RATE,
  BASELINE_COLLECTION_RATE,
  IMPROVED_COLLECTION_RATE,
  CONSERVATIVE_REVENUE_PER_UNIT,
  AVG_MONTHLY_BILL,
} from './pricing'
import { onboardingTimeline } from './timeline'
import { stats, clientProof } from './stats'
import { whiteLabelTiers } from './whiteLabelTiers'
import { securityPillars } from './security'
import { mainNav, ctaButtons } from './navigation'

describe('features data', () => {
  it('management has ≥15 features', () => {
    expect(management.length).toBeGreaterThanOrEqual(15)
  })
  it('resident has ≥10 features', () => {
    expect(resident.length).toBeGreaterThanOrEqual(10)
  })
  it('all management features have required fields', () => {
    management.forEach((f) => {
      expect(f.id).toBeTruthy()
      expect(f.title).toBeTruthy()
      expect(f.description).toBeTruthy()
      expect(f.icon).toBeTruthy()
    })
  })
  it('additional features array exists', () => {
    expect(Array.isArray(additional)).toBe(true)
  })
  it('management feature IDs are unique', () => {
    const ids = management.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('resident feature IDs are unique', () => {
    const ids = resident.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('pricing constants', () => {
  it('SUBSCRIPTION_RATE is 100', () => expect(SUBSCRIPTION_RATE).toBe(100))
  it('BASELINE_COLLECTION_RATE is 0.60', () =>
    expect(BASELINE_COLLECTION_RATE).toBe(0.6))
  it('IMPROVED_COLLECTION_RATE is 0.84', () =>
    expect(IMPROVED_COLLECTION_RATE).toBe(0.84))
  it('CONSERVATIVE_REVENUE_PER_UNIT is 500', () =>
    expect(CONSERVATIVE_REVENUE_PER_UNIT).toBe(500))
  it('AVG_MONTHLY_BILL is 3000', () => expect(AVG_MONTHLY_BILL).toBe(3000))
})

describe('timeline data', () => {
  it('has exactly 9 steps', () => {
    expect(onboardingTimeline.length).toBe(9)
  })
  it('all steps have required fields', () => {
    onboardingTimeline.forEach((step) => {
      expect(step.id).toBeTruthy()
      expect(step.title).toBeTruthy()
      expect(step.description).toBeTruthy()
      expect(typeof step.estimatedDays).toBe('number')
    })
  })
})

describe('stats data', () => {
  it('has 4 stats', () => {
    expect(stats.length).toBe(4)
  })
  it('has 2 client proof entries', () => {
    expect(clientProof.length).toBe(2)
  })
})

describe('security data', () => {
  it('has exactly 5 pillars', () => {
    expect(securityPillars.length).toBe(5)
  })
  it('all pillars have required fields', () => {
    securityPillars.forEach((p) => {
      expect(p.id).toBeTruthy()
      expect(p.title).toBeTruthy()
      expect(p.description).toBeTruthy()
      expect(p.icon).toBeTruthy()
      expect(Array.isArray(p.details)).toBe(true)
    })
  })
})

describe('white label tiers', () => {
  it('has exactly 3 tiers', () => {
    expect(whiteLabelTiers.length).toBe(3)
  })
  it('exactly one tier is highlighted', () => {
    expect(whiteLabelTiers.filter((t) => t.highlighted).length).toBe(1)
  })
})

describe('navigation data', () => {
  it('mainNav has links', () => {
    expect(mainNav.length).toBeGreaterThan(0)
  })
  it('ctaButtons has primary and secondary', () => {
    expect(ctaButtons.some((c) => c.variant === 'primary')).toBe(true)
    expect(ctaButtons.some((c) => c.variant === 'secondary')).toBe(true)
  })
})
