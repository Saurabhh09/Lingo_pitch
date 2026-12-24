import { PRACTICE_SCENARIOS, type PracticeScenario } from '../data/scenarios'

export interface ScenarioMatchResult {
  matched: boolean
  scenario: PracticeScenario | null
  message: string
}

export const NO_MATCH_MESSAGE =
  'This preview has six prepared topics. Pick one below, or explore custom topics in the beta.'

export function matchScenarioByTopic(rawQuery: string): ScenarioMatchResult {
  const query = rawQuery.trim().toLowerCase()
  if (!query) {
    return {
      matched: false,
      scenario: null,
      message: 'Type a topic or choose one of the six prepared chips below.',
    }
  }

  // Exact or substring match on chip label / topic label first
  for (const scenario of PRACTICE_SCENARIOS) {
    if (
      scenario.topicLabel.toLowerCase().includes(query) ||
      scenario.chipLabel.toLowerCase().includes(query) ||
      query.includes(scenario.topicLabel.toLowerCase())
    ) {
      return {
        matched: true,
        scenario,
        message: `Showing prepared example: ${scenario.topicLabel}.`,
      }
    }
  }

  // Keyword scoring across prepared fixtures
  let bestScore = 0
  let bestScenario: PracticeScenario | null = null

  for (const scenario of PRACTICE_SCENARIOS) {
    let score = 0
    for (const kw of scenario.keywords) {
      if (query.includes(kw.toLowerCase())) {
        score += kw.length
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestScenario = scenario
    }
  }

  if (bestScenario && bestScore > 0) {
    return {
      matched: true,
      scenario: bestScenario,
      message: `Showing prepared example: ${bestScenario.topicLabel}.`,
    }
  }

  return {
    matched: false,
    scenario: null,
    message: NO_MATCH_MESSAGE,
  }
}

export function interpolateSampleNames(
  text: string,
  learnerName: string,
  partnerName: string,
): string {
  const safeLearner = learnerName.trim() || 'Mira'
  const safePartner = partnerName.trim() || 'Kabir'
  return text
    .replaceAll('{learner}', safeLearner)
    .replaceAll('{partner}', safePartner)
}
