import { describe, expect, it } from 'vitest'
import {
  createInitialStudioState,
  deriveLearnerStats,
  studioReducer,
} from '../../src/state/StudioProvider'

describe('studioReducer', () => {
  it('auto-derives app name until explicitly overridden, then supports relink', () => {
    let state = createInitialStudioState()
    state = studioReducer(state, { type: 'SET_INSTITUTE', value: 'Riverstone Academy' })
    expect(state.brand.appName).toBe('Riverstone Learn')

    state = studioReducer(state, { type: 'SET_APP_NAME', value: 'SpeakWithRS' })
    state = studioReducer(state, { type: 'SET_INSTITUTE', value: 'Summit English' })
    expect(state.brand.appName).toBe('SpeakWithRS')

    state = studioReducer(state, { type: 'USE_SUGGESTED_APP_NAME' })
    expect(state.brand.appName).toBe('Summit Learn')
    expect(state.brand.appNameEdited).toBe(false)
  })

  it('clamps brand fields to configured character limits', () => {
    let state = createInitialStudioState()
    state = studioReducer(state, { type: 'SET_INSTITUTE', value: 'A'.repeat(90) })
    state = studioReducer(state, { type: 'SET_APP_NAME', value: 'B'.repeat(50) })
    state = studioReducer(state, { type: 'SET_TAGLINE', value: 'C'.repeat(120) })
    expect(state.brand.institute).toHaveLength(64)
    expect(state.brand.appName).toHaveLength(32)
    expect(state.brand.tagline).toHaveLength(80)
  })

  it('awards +10 XP once per scenario and prevents farming on repeated clicks', () => {
    let state = createInitialStudioState()
    expect(deriveLearnerStats(state).totalXp).toBe(1240)

    // Wrong answer gives no XP
    state = studioReducer(state, { type: 'ANSWER_SCENARIO', scenarioId: 'old-friends', option: 'A' })
    expect(state.quizByScenario['old-friends']?.status).toBe('wrong')
    expect(deriveLearnerStats(state).totalXp).toBe(1240)

    // Retry then correct gives +10 XP
    state = studioReducer(state, { type: 'RETRY_SCENARIO', scenarioId: 'old-friends' })
    state = studioReducer(state, { type: 'ANSWER_SCENARIO', scenarioId: 'old-friends', option: 'B' })
    expect(deriveLearnerStats(state).totalXp).toBe(1250)

    // Repeating answer or switching device never double-awards
    state = studioReducer(state, { type: 'ANSWER_SCENARIO', scenarioId: 'old-friends', option: 'B' })
    state = studioReducer(state, { type: 'SET_DEVICE', device: 'desktop' })
    state = studioReducer(state, { type: 'SET_DEVICE', device: 'mobile' })
    expect(deriveLearnerStats(state).totalXp).toBe(1250)
  })

  it('counts the vocabulary lesson and word once separately from practice scenarios', () => {
    let state = createInitialStudioState()
    state = studioReducer(state, { type: 'ANSWER_VOCAB', option: 'B' })
    const after = deriveLearnerStats(state)
    expect(after.totalXp).toBe(1250)
    expect(after.wordsLearned).toBe(46)
    expect(after.completedLessons).toBe(9)

    state = studioReducer(state, { type: 'ANSWER_VOCAB', option: 'B' })
    expect(deriveLearnerStats(state).wordsLearned).toBe(46)
    expect(deriveLearnerStats(state).completedLessons).toBe(9)
  })

  it('keeps game match points separate from XP and locks Hacker mystery boxes after one pick', () => {
    let state = createInitialStudioState()
    state = studioReducer(state, { type: 'SET_GAME_THEME', theme: 'hacker' })
    state = studioReducer(state, { type: 'START_GAME_ROUND' })
    state = studioReducer(state, { type: 'ANSWER_GAME', option: 'B' })
    expect(state.game.miraMatchPoints).toBe(10)
    expect(deriveLearnerStats(state).totalXp).toBe(1240)

    // Pick box 1 (+40 cr)
    state = studioReducer(state, { type: 'OPEN_MYSTERY_BOX', boxIndex: 1 })
    expect(state.game.creditsTotal).toBe(40)
    // Attempt to open another box — ignored
    state = studioReducer(state, { type: 'OPEN_MYSTERY_BOX', boxIndex: 2 })
    expect(state.game.creditsTotal).toBe(40)
  })

  it('preserves identity, device, logo and progress when switching styles and supports Undo after reset', () => {
    let state = createInitialStudioState()
    state = studioReducer(state, { type: 'SET_INSTITUTE', value: 'Riverstone Academy' })
    state = studioReducer(state, { type: 'SET_LOGO', objectUrl: 'blob:test', fileName: 'r.png' })
    state = studioReducer(state, { type: 'ANSWER_SCENARIO', scenarioId: 'job-interview', option: 'C' })
    state = studioReducer(state, { type: 'SET_STYLE', style: 'futuristic' })

    expect(state.brand.institute).toBe('Riverstone Academy')
    expect(state.brand.logoObjectUrl).toBe('blob:test')
    expect(state.brand.appearance).toBe('dark')
    expect(deriveLearnerStats(state).totalXp).toBe(1250)

    state = studioReducer(state, { type: 'RESET_PREVIEW' })
    expect(state.brand.institute).toBe('Maple English Academy')
    expect(state.brand.logoObjectUrl).toBeUndefined()
    expect(deriveLearnerStats(state).totalXp).toBe(1240)

    state = studioReducer(state, { type: 'UNDO_RESET' })
    expect(state.brand.institute).toBe('Riverstone Academy')
    expect(deriveLearnerStats(state).totalXp).toBe(1250)
  })

  it('toggles and clears optional add-ons without changing plan or price', () => {
    let state = createInitialStudioState()
    expect(state.selectedAddOns).toEqual([])
    state = studioReducer(state, { type: 'SELECT_PLAN', plan: 'basic' })
    state = studioReducer(state, { type: 'TOGGLE_ADD_ON', addOn: 'Curriculum integration' })
    state = studioReducer(state, { type: 'TOGGLE_ADD_ON', addOn: 'Assignment management' })
    expect(state.selectedPlan).toBe('basic')
    expect(state.selectedAddOns).toEqual(['Curriculum integration', 'Assignment management'])

    state = studioReducer(state, { type: 'TOGGLE_ADD_ON', addOn: 'Curriculum integration' })
    expect(state.selectedAddOns).toEqual(['Assignment management'])

    state = studioReducer(state, { type: 'CLEAR_ADD_ONS' })
    expect(state.selectedAddOns).toEqual([])
    expect(state.selectedPlan).toBe('basic')
  })
})
